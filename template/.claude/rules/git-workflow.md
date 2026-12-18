# Git workflow

## Commits

- One logical change per commit. If the diff mixes two unrelated things,
  split it.
- Subject: imperative, ~50 chars, no trailing period. Body only when the
  *why* is not obvious from the diff.
- Never commit debug output, secrets, or generated files the repo ignores.

## Branches

- Work on a branch, not the default one, unless the repo clearly commits
  directly.
- Branch name: `<type>/<short-description>` (`fix/login-timeout`).

## Before pushing

- Full test suite run, output read.
- `git diff` reviewed once more for accidental files.
- Force pushes: `--force-with-lease` only, never plain `--force`.
