# Environment variables

## Backend

Copy the root `.env.example` to `backend/.env` for local development, or configure these variables in your hosting provider:

| Variable | Required | Description |
|---|---|---|
| PORT | No | API port; defaults to 8080 |
| DATABASE_URL | Yes | PostgreSQL connection URL |
| JWT_SECRET | Yes | Random secret of at least 32 characters |
| FRONTEND_ORIGIN | No | Exact frontend origin; defaults to http://localhost:5173 |
| RUST_LOG | No | Rust tracing filter |

Generate a secret locally with `openssl rand -base64 48`. Do not commit the generated value.

## Frontend

Copy `frontend/.env.example` to `frontend/.env.local`:

| Variable | Required | Description |
|---|---|---|
| VITE_API_BASE_URL | No | Backend API base URL; defaults to http://localhost:8080 |

Only non-secret public configuration belongs in variables prefixed with `VITE_`. Never put JWT secrets, database passwords, payment secrets or private API keys in frontend variables.

## Future integrations

Market-data, AI and payment provider variables are placeholders only. Do not configure paid providers or enable billing without explicit owner approval and a cost review.
