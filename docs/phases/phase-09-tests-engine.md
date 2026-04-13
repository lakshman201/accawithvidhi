# Phase 9 — Tests engine (MCQ / mock)

## Goal

Full assessment lifecycle: author tests, start attempt, submit answers, score (including negative marking, sections), review, leaderboard for mocks.

## Prerequisites

- Phase 7; `tests`, `questions`, `options`, attempts tables.

## Tasks

- [ ] Admin APIs: create/patch tests, questions, options, sections.
- [ ] User APIs: start attempt, submit answer, final submit, get result/review, leaderboard.
- [ ] Scoring service: unit-tested for edge cases.
- [ ] `allows_pause` / resume behavior server-authoritative.
- [ ] Rank job for mock tests (async) if heavy.

## Deliverables

- [ ] Spec’d attempt states and scoring documented.
- [ ] Tests for scoring and attempt lifecycle.

## Validation

- Max attempts, shuffle flags, and timers behave as configured.

## Frontend note

- Test-taking UI is critical: timer visibility, question navigation, accessibility—design in Plan Mode with reference apps; avoid clutter during attempts.
