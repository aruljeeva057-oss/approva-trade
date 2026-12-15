# Testing plan

## Phase 1 checks

- Backend: cargo fmt --check, cargo check, cargo test.
- Frontend: npm install, npm run build.
- API smoke test: start the backend and request GET /health; expect HTTP 200 and JSON with status ok.
- Responsive UI: verify mobile and desktop widths.

## Release acceptance tests (planned)

- Registration, login, session expiry and authorization.
- FREE/PREMIUM access enforcement and verified payment transitions.
- Market provider outage, stale quote and missing-data behavior.
- Company metric provenance and indicator calculations.
- AI answer evidence, quotas, provider errors and unsafe-claim handling.
- Paper order validation, virtual cash, positions and P&L calculations.
- Watchlist ownership, rate limits, secrets handling and account deletion.

No release should claim a feature is complete until its tests pass against real implementations.
