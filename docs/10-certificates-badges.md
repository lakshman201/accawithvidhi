# Requirement: Certificates & Badges

## What the specification requires

- **Certificates:** Linked to user, optional course and/or `test_attempt_id`; `verification_code`; PDF and QR in GCS; revoke fields.
- **Triggers:** Course completion when all content items completed in `user_content_progress`; test when submitted and `percentage >= pass_percentage`.
- **Job:** PDF (e.g. WeasyPrint), upload, QR linking to public verify URL; `GET /certificates/verify/:code` public, no auth.
- **Badges:** Definitions with `trigger_type` and `trigger_value`; `user_badges` with context JSON.

## How we will fulfill it

1. **Completion detection:** After progress update or test submit, service checks course-wide completion or test pass; enqueue certificate job (idempotent by unique constraint on logical cert key if needed).
2. **PDF pipeline:** Template HTML/CSS → render PDF → upload to GCS → save URLs; generate QR image pointing to verify route.
3. **Verification:** Read-only endpoint returns non-sensitive certificate data; handle `revoked_at` with clear response.
4. **Badges:** Post-enrollment/post-attempt job evaluates rules from `badges` table; insert `user_badges` once per achievement.

## Acceptance checklist

- [ ] No duplicate certificates for the same course/test achievement (define uniqueness).
- [ ] Revoked certificates show as invalid on verify.
- [ ] PDF generation failures logged and retryable (`16-background-jobs.md`).
