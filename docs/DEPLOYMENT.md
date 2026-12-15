# Deployment

## Local

Backend prerequisites: Rust stable toolchain. From backend/, run cargo run; the API binds to 127.0.0.1:8080 by default.

Frontend prerequisites: Node.js and npm. From frontend/, run npm install and npm run dev.

## Production readiness

Before deployment: configure an explicit CORS allowlist and HTTPS; add PostgreSQL migrations, backups and connection management; implement authentication, authorization, rate limits and observability; configure licensed market-data providers and show source/timestamps; add automated tests and CI; configure secrets in the hosting platform, never in source control; complete privacy, financial-disclosure and applicable SEBI/legal review.

Choose free tiers only after checking their current limits, sleeping behavior, data retention and commercial terms. Do not enable paid resources without owner approval.
