---
name: verification-before-completion
description: Check work against reality before claiming it is done, fixed, or passing. Use right before reporting completion, committing, or opening a PR.
---

# Verify before claiming done

A claim of "done" is a claim about the world. Check the world.

1. Re-run the exact command that proves it: tests, build, lint, typecheck.
   Not a similar one, not one from earlier in the session.
2. Read the output. Exit code 0 with warnings still relevant? Skips?
   Failures in files you did not touch?
3. Walk the original request item by item. Every requirement either
   demonstrated or explicitly called out as not done.
4. Check the diff itself: `git diff` for debug logging, TODOs, unrelated
   edits, secrets, half-finished refactors.
5. If anything fails: say so with the output, and keep going. Partial
   honesty beats complete-looking silence.

## Never

- Report a passing suite you did not run.
- Say "should work now".
- Bury a failure under a success summary.
