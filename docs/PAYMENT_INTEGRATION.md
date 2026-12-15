# Payment integration

Payments are not implemented. The product intends to offer FREE at ₹0 and PREMIUM at ₹10 per month.

Before enabling billing, select an Indian payment provider (for example, Razorpay only after owner approval), verify current fees and terms, configure credentials in server-side secrets, and implement:

- server-created checkout sessions;
- signed webhook verification;
- idempotent event processing and unique provider references;
- payment state reconciliation and subscription expiry/downgrade;
- refunds, cancellations and clear receipts;
- tests for invalid signatures, duplicate events, delayed events and failed payments.

Never trust a browser redirect as proof of payment. Never show premium as active until the server verifies the payment. Do not collect or store card/UPI credentials directly.
