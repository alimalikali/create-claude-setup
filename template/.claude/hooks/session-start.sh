#!/usr/bin/env bash
# SessionStart hook — injects git context at the top of every session.
# Plain stdout from this hook becomes context, so no JSON envelope is needed.
set -uo pipefail

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0

# --show-current is empty when detached, and unlike `rev-parse --abbrev-ref` it
# does not print "HEAD" and fail at the same time on a repo with no commits.
branch=$(git branch --show-current 2>/dev/null)
[ -n "$branch" ] || branch="(detached)"

dirty=$(git status --porcelain -uall 2>/dev/null | wc -l | tr -d ' ')

printf 'Branch: %s\nUncommitted files: %s\nRecent commits:\n%s\n' \
  "$branch" "$dirty" "$(git log -3 --pretty=format:'%h %s' 2>/dev/null || true)"
