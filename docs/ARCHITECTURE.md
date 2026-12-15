# Architecture

## Release 1 boundary

The repository starts as a modular monolith: a React/TypeScript browser client and a Rust/Axum HTTP API. PostgreSQL is the planned system of record and will be introduced with versioned migrations before persistent user or subscription features are released.

## Planned modules

- Identity and access: registration, login, sessions and roles.
- Market data: provider adapters for NSE/BSE-compatible data vendors; every quote carries provider, exchange, currency and observed timestamp.
- Company intelligence: fundamentals, technical indicators and comparison calculations based on sourced data.
- AI orchestration: provider-neutral interface, request limits, evidence context and auditable outputs.
- Paper trading: virtual cash, simulated orders, holdings, fee assumptions and realised/unrealised P&L.
- Plans and billing: FREE and PREMIUM entitlements enforced by the API, with verified payment webhooks.
- Learning and notifications: educational content, watchlists, alerts and user preferences.

## Trust boundaries

The browser is untrusted. All authorization, premium checks, quotas, payment verification and input validation belong on the server. Provider credentials are server-side environment secrets. External market and AI providers are untrusted inputs and their outputs must be validated before display.

## API conventions

- JSON over HTTPS in production; business endpoints under /api/v1.
- Health endpoint: GET /health.
- UTC timestamps in ISO 8601 format.
- Explicit error responses; never silently replace unavailable live data with fabricated values.

## Future deployment shape

Static frontend hosting → HTTPS API service → PostgreSQL. Optional market-data and AI adapters are enabled only after credentials, licensing, cost and operational limits are reviewed.
