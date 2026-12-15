use argon2::{
    password_hash::{rand_core::OsRng, PasswordHash, PasswordHasher, PasswordVerifier, SaltString},
    Argon2,
};
use axum::{
    extract::State,
    http::{header, HeaderValue, Method, StatusCode},
    routing::{get, post},
    Json, Router,
};
use chrono::{Duration, Utc};
use jsonwebtoken::{encode, EncodingKey, Header};
use serde::{Deserialize, Serialize};
use sqlx::{postgres::PgPoolOptions, FromRow, PgPool};
use std::{env, net::SocketAddr, sync::Arc};
use tower_http::{cors::CorsLayer, trace::TraceLayer};
use uuid::Uuid;

#[derive(Clone)]
struct AppState {
    db: PgPool,
    jwt_secret: Arc<String>,
}

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
    service: &'static str,
}

#[derive(Serialize)]
struct ApiError {
    error: &'static str,
    message: String,
}

#[derive(Deserialize)]
struct RegisterRequest {
    email: String,
    password: String,
    display_name: String,
}

#[derive(Deserialize)]
struct LoginRequest {
    email: String,
    password: String,
}

#[derive(FromRow)]
struct UserRecord {
    id: Uuid,
    email: String,
    display_name: String,
    password_hash: String,
    plan_code: String,
    account_status: String,
}

#[derive(Serialize)]
struct PublicUser {
    id: Uuid,
    email: String,
    display_name: String,
    plan: String,
}

#[derive(Serialize)]
struct AuthResponse {
    token: String,
    token_type: &'static str,
    expires_in: i64,
    user: PublicUser,
}

#[derive(Serialize, Deserialize)]
struct Claims {
    sub: String,
    exp: usize,
}

async fn health() -> (StatusCode, Json<HealthResponse>) {
    (
        StatusCode::OK,
        Json(HealthResponse {
            status: "ok",
            service: "approva-trade-api",
        }),
    )
}

fn api_error(status: StatusCode, error: &'static str, message: impl Into<String>) -> (StatusCode, Json<ApiError>) {
    (status, Json(ApiError { error, message: message.into() }))
}

fn issue_token(user: &UserRecord, secret: &str) -> Result<AuthResponse, (StatusCode, Json<ApiError>)> {
    let expires_at = Utc::now() + Duration::hours(12);
    let claims = Claims {
        sub: user.id.to_string(),
        exp: expires_at.timestamp() as usize,
    };
    let token = encode(
        &Header::default(),
        &claims,
        &EncodingKey::from_secret(secret.as_bytes()),
    )
    .map_err(|_| api_error(StatusCode::INTERNAL_SERVER_ERROR, "TOKEN_ERROR", "Could not create a login session."))?;

    Ok(AuthResponse {
        token,
        token_type: "Bearer",
        expires_in: 12 * 60 * 60,
        user: PublicUser {
            id: user.id,
            email: user.email.clone(),
            display_name: user.display_name.clone(),
            plan: user.plan_code.clone(),
        },
    })
}

async fn register(
    State(state): State<AppState>,
    Json(payload): Json<RegisterRequest>,
) -> Result<(StatusCode, Json<AuthResponse>), (StatusCode, Json<ApiError>)> {
    let email = payload.email.trim();
    let normalized_email = email.to_lowercase();
    let display_name = payload.display_name.trim();

    if email.len() > 254 || !normalized_email.contains('@') || normalized_email.starts_with('@') || normalized_email.ends_with('@') {
        return Err(api_error(StatusCode::BAD_REQUEST, "INVALID_EMAIL", "Enter a valid email address."));
    }
    if payload.password.len() < 12 || payload.password.len() > 128 {
        return Err(api_error(StatusCode::BAD_REQUEST, "INVALID_PASSWORD", "Password must contain 12 to 128 characters."));
    }
    if display_name.is_empty() || display_name.len() > 80 {
        return Err(api_error(StatusCode::BAD_REQUEST, "INVALID_NAME", "Name must contain 1 to 80 characters."));
    }

    let salt = SaltString::generate(&mut OsRng);
    let password_hash = Argon2::default()
        .hash_password(payload.password.as_bytes(), &salt)
        .map_err(|_| api_error(StatusCode::INTERNAL_SERVER_ERROR, "HASH_ERROR", "Could not secure the password."))?
        .to_string();

    let user = sqlx::query_as::<_, UserRecord>(
        "INSERT INTO users (id, email, email_normalized, display_name, password_hash) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, display_name, password_hash, plan_code, account_status"
    )
    .bind(Uuid::new_v4())
    .bind(email)
    .bind(&normalized_email)
    .bind(display_name)
    .bind(password_hash)
    .fetch_one(&state.db)
    .await
    .map_err(|error| {
        if let sqlx::Error::Database(db_error) = &error {
            if db_error.code().as_deref() == Some("23505") {
                return api_error(StatusCode::CONFLICT, "EMAIL_EXISTS", "An account with this email already exists.");
            }
        }
        tracing::error!(?error, "Registration database operation failed");
        api_error(StatusCode::INTERNAL_SERVER_ERROR, "DATABASE_ERROR", "Could not create the account. Please try again.")
    })?;

    let response = issue_token(&user, &state.jwt_secret)?;
    Ok((StatusCode::CREATED, Json(response)))
}

async fn login(
    State(state): State<AppState>,
    Json(payload): Json<LoginRequest>,
) -> Result<Json<AuthResponse>, (StatusCode, Json<ApiError>)> {
    let normalized_email = payload.email.trim().to_lowercase();
    let user = sqlx::query_as::<_, UserRecord>(
        "SELECT id, email, display_name, password_hash, plan_code, account_status FROM users WHERE email_normalized = $1"
    )
    .bind(normalized_email)
    .fetch_optional(&state.db)
    .await
    .map_err(|error| {
        tracing::error!(?error, "Login database operation failed");
        api_error(StatusCode::INTERNAL_SERVER_ERROR, "DATABASE_ERROR", "Login is temporarily unavailable.")
    })?;

    let Some(user) = user else {
        return Err(api_error(StatusCode::UNAUTHORIZED, "INVALID_CREDENTIALS", "Email or password is incorrect."));
    };
    if user.account_status != "ACTIVE" {
        return Err(api_error(StatusCode::FORBIDDEN, "ACCOUNT_DISABLED", "This account is disabled."));
    }

    let parsed_hash = PasswordHash::new(&user.password_hash)
        .map_err(|_| api_error(StatusCode::INTERNAL_SERVER_ERROR, "HASH_ERROR", "Stored password data is invalid."))?;
    if Argon2::default().verify_password(payload.password.as_bytes(), &parsed_hash).is_err() {
        return Err(api_error(StatusCode::UNAUTHORIZED, "INVALID_CREDENTIALS", "Email or password is incorrect."));
    }

    Ok(Json(issue_token(&user, &state.jwt_secret)?))
}

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();
    tracing_subscriber::fmt()
        .with_env_filter(env::var("RUST_LOG").unwrap_or_else(|_| "approva_trade_api=info,tower_http=info".into()))
        .init();

    let database_url = env::var("DATABASE_URL").expect("DATABASE_URL must be configured");
    let jwt_secret = env::var("JWT_SECRET").expect("JWT_SECRET must be configured");
    if jwt_secret.len() < 32 {
        panic!("JWT_SECRET must contain at least 32 characters");
    }

    let db = PgPoolOptions::new()
        .max_connections(10)
        .connect(&database_url)
        .await
        .expect("Could not connect to PostgreSQL");

    sqlx::raw_sql(include_str!("../migrations/0001_create_users.sql"))
        .execute(&db)
        .await
        .expect("Could not apply initial database migration");

    let allowed_origin = env::var("FRONTEND_ORIGIN").unwrap_or_else(|_| "http://localhost:5173".into());
    let allowed_origin = HeaderValue::from_str(&allowed_origin).expect("FRONTEND_ORIGIN must be a valid origin");
    let cors = CorsLayer::new()
        .allow_origin(allowed_origin)
        .allow_methods([Method::GET, Method::POST])
        .allow_headers([header::CONTENT_TYPE, header::AUTHORIZATION]);

    let state = AppState { db, jwt_secret: Arc::new(jwt_secret) };
    let app = Router::new()
        .route("/health", get(health))
        .route("/api/v1/auth/register", post(register))
        .route("/api/v1/auth/login", post(login))
        .with_state(state)
        .layer(cors)
        .layer(TraceLayer::new_for_http());

    let port = env::var("PORT").ok().and_then(|value| value.parse::<u16>().ok()).unwrap_or(8080);
    let address = SocketAddr::from(([0, 0, 0, 0], port));
    let listener = tokio::net::TcpListener::bind(address).await.expect("failed to bind API listener");
    tracing::info!("APPROVA TRADE API listening on http://{address}");
    axum::serve(listener, app).await.expect("API server failed");
}
