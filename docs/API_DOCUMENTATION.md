# API documentation

## Current endpoint

### GET /health

Returns a service liveness response:

```json
{ "status": "ok", "service": "approva-trade-api" }
```

## Planned API surface

The following are design targets and are not implemented in this foundation release:

- POST /api/v1/auth/register, POST /api/v1/auth/login
- GET /api/v1/market/overview, GET /api/v1/market/instruments
- GET /api/v1/companies/{symbol}, GET /api/v1/companies/{symbol}/analysis
- GET /api/v1/watchlist, POST /api/v1/watchlist
- GET /api/v1/portfolio, POST /api/v1/paper/orders
- GET /api/v1/learning, GET /api/v1/subscription

Authenticated routes will use server-validated credentials. Premium-only operations will be checked against persisted subscription state on every request, not a client-side flag.
