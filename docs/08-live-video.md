# Requirement: Live Video System

## What the specification requires

- **Provider:** Recommended **100ms** (alternatives: Agora, Zoom, YouTube Live)—stored on `live_classes.live_provider`.
- **Backend:** Create room via provider API when scheduled; store `provider_room_id`, `join_url`, encrypted `host_url`; issue participant/host tokens on demand.
- **Frontend:** Embed provider SDK (e.g. `@100mslive/react-sdk`).
- **Flow:** Schedule → reminders → student join (enrollment + token) → status `live` / `ended` → optional `recording_url`.

## How we will fulfill it

1. **Abstraction:** Implement `LiveService` with provider interface (`create_room`, `join_token`, `host_token`) so switching providers is localized.
2. **100ms:** On `POST .../live`, call REST API to create room; persist IDs; short-lived JWT for join from `GET .../content/:id/live` after enrollment check.
3. **Status:** Admin `PATCH` updates `live_classes.status`; optionally push to cache for fast “is live” reads.
4. **Secrets:** API keys and token signing secrets in Secret Manager; never expose host token to students.
5. **Reminders:** Queue job 30 minutes before `scheduled_at` (`16-background-jobs.md`).

## Acceptance checklist

- [ ] Only enrolled users receive join tokens for paid live classes.
- [ ] Instructor flow uses separate host token/url with correct role.
- [ ] Tokens expire and can be refreshed on new `GET` without breaking class.
