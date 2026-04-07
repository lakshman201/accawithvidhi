# Requirement: Forum / Q&A

## What the specification requires

- **Posting:** Registered users (free or paid) post threads and replies; guests read only.
- **Features:** Accepted answer (thread author), pin/lock/delete (admin), upvote/downvote (one per user per post), optional `course_id` / `content_item_id` on threads.
- **Moderation:** Soft delete; responses show `[deleted]`; admin actions in audit log.

## How we will fulfill it

1. **APIs:** Implement routes under `/api/v1/forum/...` as in the spec; use transactions for vote updates to keep `upvote_count` consistent or derive count from `forum_votes` (choose one strategy and stick to it).
2. **Authorization:** `require_role` for delete/pin/lock; author-only for accept answer; validate thread ownership.
3. **Soft delete:** Set `is_deleted`, strip body in serializer layer for non-mods; retain row for audit.
4. **Audit:** On admin destructive actions, insert `audit_logs` (`17-security.md`).

## Acceptance checklist

- [ ] Guests cannot POST; authenticated users can per matrix.
- [ ] Voting idempotent via `UNIQUE (post_id, user_id)`.
- [ ] Deleted content never leaks raw text to clients.
