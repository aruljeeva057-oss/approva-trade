use axum::{http::StatusCode, routing::get, Json, Router};
use serde::Serialize;
use std::{env, net::SocketAddr};
use tower_http::{cors::CorsLayer, trace::TraceLayer};

#[derive(Serialize)]
struct HealthResponse { status: &'static str, service: &'static str }

async fn health() -> (StatusCode, Json<HealthResponse>) {
    (StatusCode::OK, Json(HealthResponse { status: "ok", service: "approva-trade-api" }))
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt().with_env_filter(
        env::var("RUST_LOG").unwrap_or_else(|_| "approva_trade_api=info,tower_http=info".into())
    ).init();
    // Permissive CORS is for local scaffolding only. Restrict origins before deployment.
    let app = Router::new().route("/health", get(health))
        .layer(CorsLayer::permissive()).layer(TraceLayer::new_for_http());
    let port = env::var("PORT").ok().and_then(|v| v.parse::<u16>().ok()).unwrap_or(8080);
    let address = SocketAddr::from(([127, 0, 0, 1], port));
    let listener = tokio::net::TcpListener::bind(address).await.expect("failed to bind API listener");
    tracing::info!("APPROVA TRADE API listening on http://{address}");
    axum::serve(listener, app).await.expect("API server failed");
}
