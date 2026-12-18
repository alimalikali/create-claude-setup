---
name: receiving-code-review
description: Handle code review feedback with rigor instead of reflexive agreement. Use when responding to review comments on your own change.
---

# Receiving code review

Review feedback is a report, not an order. Verify before you implement.

1. **Understand before answering.** Read the full comment in context. If it is
   unclear, ask -- do not guess and do not perform agreement.
2. **Check the claim.** Reproduce the bug the reviewer describes, or prove
   the existing code already handles it. Reviewers are right often, not always.
3. **Agree in one line when right.** No "great point!" padding. Say what you
   will change, or push back with evidence.
4. **Push back with evidence when wrong.** Quote the code, the test, the docs.
   "I think it's fine" is not a rebuttal.
5. **Fix the class, not the instance.** If one caller was wrong, grep the rest.
6. **Re-run the tests.** Every fix gets verified like any other change.

Never mark a comment resolved without either a change or a stated reason.
