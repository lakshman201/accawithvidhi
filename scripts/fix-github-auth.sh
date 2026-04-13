#!/usr/bin/env bash
# Fix Git push to GitHub when the keyring token is invalid or the wrong account is used.
# Run from anywhere:  bash scripts/fix-github-auth.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> 1. Log in with the GitHub user that can push to this repo (browser opens)"
echo "    Repo: lakshman201/accawithvidhi — use that owner’s account or a collaborator with write access."
gh auth login -h github.com --web --git-protocol https

echo ""
echo "==> 2. Use GitHub CLI as Git’s credential helper (stops wrong Keychain user being used)"
gh auth setup-git

echo ""
echo "==> 3. Check auth"
gh auth status

echo ""
echo "==> 4. Test read access to origin"
git ls-remote origin HEAD

echo ""
BRANCH="$(git branch --show-current)"
echo "==> 5. Push current branch: $BRANCH"
git push -u origin "$BRANCH"

echo ""
echo "Done. If push still fails with 'denied to <user>', that user needs write access on GitHub, or change origin to your fork."
