# Database schema plan

PostgreSQL will be added with SQL migrations before any persistent feature ships. This is a design outline, not an applied schema.

## Planned tables

- users: id, email, password_hash, display_name, status, created_at, updated_at.
- sessions or refresh_tokens: user_id, hashed_token, expires_at, revoked_at.
- subscriptions: user_id, plan_code (FREE/PREMIUM), status, period_start, period_end, provider_reference.
- payments: provider, provider_payment_id, amount_paise, currency, status, verified_at; unique provider payment reference.
- watchlists and watchlist_items: user-owned symbols with unique membership constraints.
- paper_portfolios, paper_orders, paper_positions: virtual balances and simulated activity, isolated from real brokerage.
- ai_usage: user, provider, model, usage units, request timestamp and outcome.
- audit_events: security-sensitive events without storing secrets.

Use UUID primary keys, foreign keys, appropriate indexes, UTC timestamps and migration rollback strategy. Store payment amounts as integer paise. Never store raw passwords, API keys or payment credentials.
