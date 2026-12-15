# APPROVA TRADE

**Smarter Stock Market Decisions, Powered by AI.**

APPROVA TRADE is an India-focused stock-market intelligence and trading-learning platform for NSE and BSE users. It is designed to help people understand companies, market information, portfolio risk and trading concepts. The initial release focuses on a secure foundation; market data, AI analysis, subscriptions and paper trading will be added in staged releases.

## Product principles

- **India first:** NSE/BSE context, INR currency and India-specific disclosures.
- **Two plans only:** FREE (₹0) and PREMIUM (₹10/month). Premium access must be verified by the backend.
- **Learning before execution:** paper trading and portfolio simulation only. No real-money order placement.
- **Evidence over guesses:** never fabricate prices, company metrics, news, AI results or payment confirmations.
- **Free-first infrastructure:** no paid provider or service may be enabled without the project owner's approval.
- **Security by default:** secrets stay in environment variables; never commit API keys, tokens or passwords.

## Current status

**Phase 1 — foundation:** repository structure, initial React/TypeScript client, Rust/Axum API health endpoint, configuration example and architecture/security documentation.

Not yet implemented: production authentication, database migrations, live market data, AI analysis, paper-trading engine, payment processing, alerts and premium entitlements. Do not treat placeholder screens or sample configuration as working services.

## Planned stack

- Frontend: React, TypeScript, Vite
- Backend: Rust, Axum, Tokio
- Database: PostgreSQL (introduced with migrations in the persistence phase)
- Integrations: provider interfaces with explicit configuration and transparent data timestamps

## Local development

### Backend
```bash
cd backend
cargo run
```
The API listens on `http://127.0.0.1:8080` by default. Check `GET /health`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
The Vite development server prints its local URL. Set `VITE_API_BASE_URL` when the API is hosted elsewhere.

## Plans

| Feature | FREE — ₹0 | PREMIUM — ₹10/month |
|---|---:|---:|
| Account and basic market dashboard | Planned | Included |
| Company profiles and basic analysis | Planned | Included |
| Basic AI usage | Limited, planned | Higher limits, planned |
| Watchlist and learning centre | Planned | Included |
| Paper trading and simulation | Planned | Advanced analytics, planned |
| Advanced reports, comparisons and alerts | — | Planned |

The plan table describes intended product scope, not currently available entitlements. Premium billing must not be activated until a payment provider, webhook verification and subscription rules are implemented and tested.

## Safety and financial disclosures

APPROVA TRADE is an educational and market-information product, not a broker. It does not execute real trades. Market information can be delayed, incomplete or unavailable; every displayed data point must identify its source and timestamp. AI output may be wrong and must not promise returns or present unsupported certainty. Personalized securities advice and paid recommendations require a separate legal and SEBI-compliance review before release.

## Project documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API documentation](docs/API_DOCUMENTATION.md)
- [Database schema plan](docs/DATABASE_SCHEMA.md)
- [Environment variables](docs/ENVIRONMENT_VARIABLES.md)
- [Security](docs/SECURITY.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Payments and subscriptions](docs/PAYMENT_INTEGRATION.md)
- [Testing plan](docs/TESTING.md)

## License

No open-source license has been selected yet. All rights remain with the project owner unless a license is added.
