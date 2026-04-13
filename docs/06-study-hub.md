# Requirement: Study Hub Module

## What the specification requires

- **Access:** `is_free` content for all registered users; paid content requires active enrollment in the parent course; unauthenticated users see titles but get **401** on access.
- **Gating:** Middleware-style check on `GET /content/:id` (and related) as in the spec’s pseudo-code.
- **Video progress:** Frontend pings progress every ~30s; backend updates `user_content_progress`.
- **Mock tests:** When `allows_pause` is true, attempts stay `in_progress`; resume with server-authoritative timing.

## How we will fulfill it

1. **Single gate function:** Implement `check_content_access(content_id, user)` in a service used by content, video, note, live, and test detail endpoints. Return 401 if no user and not public; 403 if registered but not enrolled for paid items.
2. **Progress endpoint:** `PATCH /api/v1/content/:id/progress` validates ownership and updates `user_content_progress` (status, `progress_pct`, timestamps).
3. **Timer:** Store `started_at` on attempt; on resume, compute elapsed from server clock and stored checkpoints; document contract for frontend (no client-only timer for graded tests).
4. **Content tree:** `GET .../courses/:course_id/content` returns ordered tree; filter or mask nodes for guests vs enrolled per spec.

## Acceptance checklist

- [ ] Paid content never streams without enrollment (including signed URLs scoped to user/session where applicable).
- [ ] Progress updates idempotent and safe under retries.
- [ ] Mock pause/resume matches `tests.allows_pause` and `max_attempts`.
