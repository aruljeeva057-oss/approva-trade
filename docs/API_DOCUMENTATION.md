# API documentation

Base URL: `http://localhost:8080` during local development.

## Current endpoints

### GET /health
Returns service liveness:
```json
{ "status": "ok", "service": "approva-trade-api" }
```

### POST /api/v1/auth/register
Creates a user and returns a 12-hour bearer token.

Request:
```json
{
  "email": "farmer@example.com",
  "password": "use-a-long-unique-password",
  "display_name": "Example User"
}
```

Requirements: valid email, display name 1–80 characters, password 12–128 characters. Duplicate email returns HTTP 409. New accounts receive the FREE plan by default.

### POST /api/v1/auth/login
Request:
```json
{ "email": "farmer@example.com", "password": "use-a-long-unique-password" }
```

Successful response:
```json
{
  "token": "<signed-token>",
  "token_type": "Bearer",
  "expires_in": 43200,
  "user": {
    "id": "<uuid>",
    "email": "farmer@example.com",
    "display_name": "Example User",
    "plan": "FREE"
  }
}
```

Invalid credentials return the same generic error for unknown email and incorrect password.

## Authentication notes

- Passwords are hashed with Argon2id-compatible Argon2 defaults; plaintext passwords are never stored.
- JWTs expire after 12 hours. Send them as `Authorization: Bearer <token>` when protected routes are added.
- Registration and login are currently public endpoints. Rate limiting, email verification, password reset, refresh-token rotation and account deletion are still required before public production launch.
- The current API does not yet implement authenticated profile routes, market data, AI, paper trading or payment endpoints.

## Planned API surface

- GET /api/v1/market/overview
- GET /api/v1/market/instruments
- GET /api/v1/companies/{symbol}
- GET /api/v1/companies/{symbol}/analysis
- GET /api/v1/watchlist
- GET /api/v1/portfolio
- POST /api/v1/paper/orders
- GET /api/v1/subscription

Premium entitlements will be checked by the server against persisted subscription state, never a client-side flag.
