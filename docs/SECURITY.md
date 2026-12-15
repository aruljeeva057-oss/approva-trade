# Security baseline

## Implemented in the current foundation

- Registration and login endpoints use PostgreSQL.
- Passwords are hashed with Argon2id defaults; plaintext passwords are not stored.
- Login errors do not reveal whether an email address exists.
- New accounts receive the FREE plan on the server.
- JWT bearer tokens expire after 12 hours.
- CORS uses one configured frontend origin instead of a wildcard.
- Secrets are read from environment variables and are not committed.

## Required before public production launch

- Add rate limiting and abuse protection to registration and login.
- Add email verification, password reset, refresh-token rotation/revocation and account deletion.
- Add authentication middleware and authorization before creating user-specific routes.
- Add security headers, HTTPS-only deployment and production secret management.
- Consider breached-password checks and stronger email validation.
- Add audit logging for security-sensitive events without logging secrets.
- Add dependency auditing, CI tests, backup/restore checks and incident response procedures.
- Review privacy, data retention and applicable Indian regulatory requirements.

Never commit passwords, access tokens, private keys, API keys or real customer data. Do not store raw passwords or payment credentials. The API currently has no real-money trading functionality.
