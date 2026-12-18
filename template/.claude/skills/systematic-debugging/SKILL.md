---
name: systematic-debugging
description: Root-cause a bug, test failure, or unexpected behaviour before proposing a fix. Use whenever something is broken and the cause is not yet understood.
---

# Systematic debugging

Do not edit code until you can state the cause. A patch that makes the symptom
go away without an explanation is a second bug in waiting.

## The loop

1. **Reproduce.** Smallest input that shows the problem, deterministically.
   If you cannot reproduce it, you cannot verify a fix.
2. **Read the actual error.** The full message, the stack, the failing
   assertion. Most bugs name themselves and people skip the name.
3. **Narrow.** Bisect the space: comment out, log, assert, shrink the input,
   `git bisect`. Each step must eliminate a range of possibilities.
4. **Hypothesise, then test the hypothesis.** Say out loud what you think is
   wrong and what you expect to see if you are right. Then check. Wrong
   guess is progress; adjust.
5. **Find every caller.** Before editing the function, `grep` its callers.
   Fixing only the path the ticket names leaves the siblings broken.
6. **Fix the root cause, in the shared place.** One guard in the common
   function beats a guard per caller.
7. **Prove it.** Reproducing test fails before, passes after. Full suite
   green. Remove debug logging.

## Traps

- The bug is usually where the data changes shape, not where it explodes.
- "Works on my machine" → environment: version, env var, clock, filesystem.
- A fix that requires changing many tests usually means wrong layer.
