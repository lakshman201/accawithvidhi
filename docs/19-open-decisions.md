# Requirement: Open Decisions — Decision Register

## Decision Status

Most product/tech choices are selected. Track owner and target date so follow-through is explicit.

| Topic | Options | Decision | Owner | Target date | ADR |
|-------|---------|----------|-------|-------------|-----|
| Payment gateway | Razorpay, Cashfree, PayU | **Razorpay** | Product | 2026-04-15 | ADR-001 |
| Live video | 100ms, Agora, Zoom SDK | **100ms** | Product | 2026-04-15 | ADR-002 |
| Email | SendGrid, Mailgun, SES | **SendGrid** | Product | 2026-04-15 | ADR-003 |
| SMS | Twilio, MSG91, Fast2SMS | **MSG91** | Product | 2026-04-15 | ADR-004 |
| Rich text editor | Tiptap, Quill, TinyMCE | **Tiptap** | Frontend | 2026-04-20 | ADR-005 |
| PDF certs | WeasyPrint, ReportLab, Puppeteer | **WeasyPrint** | Backend | 2026-04-20 | ADR-006 |
| YouTube delivery | iframe API | **iframe API** | Backend | 2026-04-20 | — |
| Mobile (future) | RN, Flutter | **Post-web** | Product | 2026-06-30 | — |
| Search | Postgres FTS, Typesense, Algolia | **Postgres FTS** | Backend | 2026-04-25 | ADR-007 |
| Certificate template | Custom HTML/CSS | **Custom HTML/CSS** | Design | 2026-04-25 | — |

## How we will fulfill it

1. **Decision log:** For each row, record **Decision**, **Owner**, **Date**, and **ADR link** once approved in project wiki or repo `docs/adr/`.
2. **Defaults for build:** Implement behind interfaces (`PaymentProvider`, `LiveProvider`, `EmailProvider`, `SmsProvider`) so swapping vendors does not rewrite core flows.
3. **Spikes:** Time-box PoCs for payment + live video before full sprint commitment.
4. **Search:** Ship MVP with PostgreSQL `tsvector` + GIN indexes on course title/description/forum; revisit Typesense/Algolia if scale requires.
5. **Cert template:** Design delivers HTML/CSS; backend team wires WeasyPrint template path and variables.

## Acceptance checklist

- [ ] No hard-coded vendor SDK calls scattered in services—use adapters.
- [ ] Every row has an owner and target date that is reviewed weekly.
