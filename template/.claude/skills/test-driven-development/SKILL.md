---
name: test-driven-development
description: Red-green-refactor loop for any behaviour change. Use when implementing a feature or fixing a bug, before writing implementation code.
---

# Test-driven development

1. **Red.** Write the smallest test that expresses the desired behaviour. Run
   it. It must fail, and for the reason you expect. A test that passes on the
   first run is testing something that already works.
2. **Green.** Write the smallest change that makes it pass. No extra
   flexibility, no speculative parameters.
3. **Refactor.** Clean up with the test as the safety net. Re-run after each
   step.

## Rules

- One behaviour per cycle. If the test needs three assertions to describe the
  change, split it into three cycles.
- Bug fix: the reproducing test comes first and must fail for the reported
  reason before you touch the fix.
- Never weaken or delete an assertion to get green. If the test encodes the
  wrong expectation, say so explicitly and change it as a separate step.
- Run the full suite before declaring done, not just the new test.
