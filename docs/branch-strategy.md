# Branch strategy

Document how branches are used so everyone follows the same flow. Adjust names to match your repo if they differ.

## Default branches

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code. Protected. Merges only via PR after checks pass. |
| `develop` | Integration branch for ongoing work (optional if you use trunk-based `main` + short-lived branches). |

## Feature work

- **Naming:** `feature/<short-topic>` or `feat/<ticket>-<short-topic>` (e.g. `feat/auth-refresh-token`).
- **Lifecycle:** Branch from `develop` (or `main` if trunk-based) → open PR → squash or merge commit per team preference → delete branch after merge.

## Hotfixes

- **Naming:** `hotfix/<issue>` branched from `main` (or tagged release).
- Merge back into `main` and into `develop` if applicable.

## Release tags (optional)

- Tag releases on `main`: `v1.0.0`, `v1.1.0` (semver).

## Pull requests

- Require: CI green (lint, tests), at least one review if team size allows.
- No direct pushes to `main` if branch protection is enabled.

## Cursor / local workflow

- One logical phase or feature per branch where possible; keeps reviews small and matches [implementation phases](phases/README.md).

*Last updated: fill when you lock policy.*
