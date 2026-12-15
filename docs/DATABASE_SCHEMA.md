# Database schema

The backend now applies the initial PostgreSQL migration at startup.

## Implemented: users

Migration: `backend/migrations/0001_create_users.sql`

| Column | Type | Purpose |
|---|---|---|
| id | UUID | Primary key |
| email | TEXT | User-provided email |
| email_normalized | TEXT | Lowercase unique email for login |
| display_name | TEXT | Public display name |
| password_hash | TEXT | Argon2 password hash; never plaintext |
| plan_code | TEXT | FREE or PREMIUM; defaults to FREE |
| account_status | TEXT | ACTIVE or DISABLED |
| created_at | TIMESTAMPTZ | Creation time |
| updated_at | TIMESTAMPTZ | Last update time |

## Planned tables

- sessions or refresh_tokens: hashed tokens, expiry and revocation.
- subscriptions: user, plan, status, billing period and provider reference.
- payments: provider, unique provider payment reference, amount in paise and verified status.
- watchlists and watchlist_items: user-owned symbols.
- paper_portfolios, paper_orders and paper_positions: virtual trading only.
- ai_usage: provider/model usage and request outcomes.
- audit_events: security-sensitive events without secrets.

Use UUID keys, foreign keys, indexes and UTC timestamps. Payment amounts must be integer paise. Never store raw passwords, API keys or payment credentials.
