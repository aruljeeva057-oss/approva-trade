# APPROVA TRADE

**Smarter Stock Market Decisions, Powered by AI.**

APPROVA TRADE is an India-focused stock-market intelligence and trading-learning platform for NSE and BSE users. It is designed to help people understand companies, market information, portfolio risk and trading concepts.

## Product principles

- **India first:** NSE/BSE context, INR currency and India-specific disclosures.
- **Two plans only:** FREE (₹0) and PREMIUM (₹10/month). Premium access must be verified by the backend.
- **Learning before execution:** paper trading and portfolio simulation only. No real-money order placement.
- **Evidence over guesses:** never fabricate prices, company metrics, news, AI results or payment confirmations.
- **Free-first infrastructure:** no paid provider or service may be enabled without the project owner's approval.
- **Security by default:** secrets stay in environment variables; never commit API keys, tokens or passwords.

## Current status

**Implemented foundation:** React/TypeScript frontend, Rust/Axum API, PostgreSQL user migration, registration/login endpoints, Argon2 password hashing, 12-hour JWT sessions, frontend auth forms, and project documentation.

**Not yet implemented:** email verification, password reset, refresh-token rotation, login rate limiting, authenticated profile endpoints, live market data, AI analysis, paper-trading engine, payment processing, alerts and premium entitlements. Do not treat planned features as working services.

## Technology

- Frontend: React, TypeScript, Vite
- Backend: Rust, Axum, Tokio
- Database: PostgreSQL
- Authentication: Argon2 password hashing and signed JWT bearer tokens

## Local development

### 1. Start PostgreSQL

A local PostgreSQL service is required. If Docker is installed, from the repository root run:

```bash
docker compose up -d postgres
```

This starts a local database on port 5432. It does not create any paid cloud service.

### 2. Configure the backend

Copy the root environment example into the backend folder:

```bash
cp .env.example backend/.env
```

Edit `backend/.env` and set a strong `JWT_SECRET` (at least 32 characters). The example database URL is configured for the included local Docker PostgreSQL service.

### 3. Run the backend

```bash
cd backend
cargo run
```

The API listens on `http://localhost:8080`. On startup it connects to PostgreSQL and applies the initial users migration.

Available endpoints:
- `GET /health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### 4. Run the frontend

Open a second terminal:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Registration and login require the backend and PostgreSQL to be running.

## Plans

| Feature | FREE — ₹0 | PREMIUM — ₹10/month |
|---|---:|---:|
| Account | Available | Available |
| Basic market dashboard | Planned | Included when released |
| Company profiles and basic analysis | Planned | Included when released |
| Basic AI usage | Limited, planned | Higher limits, planned |
| Watchlist and learning centre | Planned | Included when released |
| Paper trading and simulation | Planned | Advanced analytics, planned |
| Advanced reports, comparisons and alerts | — | Planned |

The plan table describes intended product scope, not currently available entitlements. Premium billing must not be activated until a payment provider, webhook verification and subscription rules are implemented and tested.

## Safety and financial disclosures

APPROVA TRADE is an educational and market-information product, not a broker. It does not execute real trades. Market information can be delayed, incomplete or unavailable; every displayed data point must identify its source and timestamp. AI output may be wrong and must not promise returns or present unsupported certainty. Personalized securities advice and paid recommendations require a separate legal and SEBI-compliance review before release.

## Project documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API documentation](docs/API_DOCUMENTATION.md)
- [Database schema](docs/DATABASE_SCHEMA.md)
- [Environment variables](docs/ENVIRONMENT_VARIABLES.md)
- [Security](docs/SECURITY.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Payments and subscriptions](docs/PAYMENT_INTEGRATION.md)
- [Testing plan](docs/TESTING.md)

## License

No open-source license has been selected yet. All rights remain with the project owner unless a license is added.
