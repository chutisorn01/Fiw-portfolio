#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

COMMIT_MSG="${1:-chore: update portfolio}"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Error: Not a git repository. Run 'git init' first."
  exit 1
fi

echo "==> Checking git status..."
git status -s

echo "==> Staging changes (respecting .gitignore)..."
git add -A

if git diff --cached --name-only | grep -E '(^|/)\.env($|\.local$|\..*\.local$)' >/dev/null 2>&1; then
  echo "ERROR: .env file is staged! Aborting to protect secrets."
  git reset
  exit 1
fi

if git diff --cached --quiet; then
  echo "No changes to commit."
else
  git commit -m "$COMMIT_MSG"
fi

if git remote get-url origin >/dev/null 2>&1; then
  CURRENT_BRANCH="$(git branch --show-current)"
  echo "==> Pushing to origin/$CURRENT_BRANCH..."
  git push -u origin "$CURRENT_BRANCH"
else
  echo "No 'origin' remote configured yet."
  echo "Run: git remote add origin <YOUR_PRIVATE_GITHUB_REPO_URL>"
  echo "Then: git push -u origin main"
fi

