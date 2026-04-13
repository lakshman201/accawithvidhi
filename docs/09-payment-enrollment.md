# Requirement: Payment & Enrollment

## What the specification requires

- **Gateways:** Razorpay (recommended), Cashfree, PayU—`orders.gateway` enum.
- **Flow:** Create order → client checkout → verify signature on success → mark `paid` → create **enrollment**; webhook as backup with idempotency.
- **Enrollment check:** SQL for active enrollment: `is_active`, `expires_at` null or future.

## How we will fulfill it

1. **Order creation:** `POST /payments/order` creates gateway order, persists `orders` row `status=created`, returns client-facing order id and key/signature needed for checkout.
2. **Verify:** `POST /payments/verify` validates payment signature server-side (HMAC per gateway doc), updates order, inserts enrollment (unique per user/course), emits events for certs/badges if needed.
3. **Webhook:** `POST /payments/webhook/:gateway` verifies signature, idempotent update (if already paid, no-op success).
4. **Refunds:** Model `refunded` status; policy for revoking enrollment (business rule—document in service).
5. **Access:** All content gates use the enrollment query from the spec.

## Acceptance checklist

- [ ] Payment success never depends on client trust—server verification mandatory.
- [ ] Duplicate webhook or double verify does not create duplicate enrollments.
- [ ] Failed/abandoned orders do not grant access.
