# Security baseline

- Do not commit secrets, access tokens, private keys or real customer data.
- Hash passwords with a modern password-hashing algorithm (Argon2id preferred) when authentication is implemented.
- Validate inputs and enforce authorization and subscription entitlements in the API.
- Apply rate limits to authentication, AI and payment-facing routes before public launch.
- Verify payment webhook signatures, reject replayed events and make processing idempotent.
- Use HTTPS in production, restrictive CORS origins, secure cookies or carefully managed bearer tokens, and security headers.
- Avoid logging passwords, tokens, full payment payloads or sensitive personal data.
- Keep dependencies updated and run tests, formatting and vulnerability checks in CI.
- Provide account deletion/data-retention processes before onboarding real users.

The initial API currently uses permissive CORS for local scaffolding only. Replace it with an explicit production allowlist before deployment.
