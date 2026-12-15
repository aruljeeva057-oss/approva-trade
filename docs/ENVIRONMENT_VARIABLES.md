# Environment variables

No real credentials are required for the Phase 1 health endpoint or static landing page.

## Backend

| Variable | Default | Purpose |
|---|---|---|
| PORT | 8080 | API listener port |
| RUST_LOG | approva_trade_api=info,tower_http=info | Logging filter |

## Frontend

| Variable | Purpose |
|---|---|
| VITE_API_BASE_URL | Optional API base URL for future client requests |

Database URLs, market-data credentials, AI provider keys, session secrets and payment-provider secrets must be added only when their modules are implemented. Keep them in the deployment provider's secret manager or an ignored local .env file. Never commit real values.
