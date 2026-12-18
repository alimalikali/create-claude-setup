---
name: writing-plans
description: Turn a spec or feature request into a step-by-step implementation plan before touching code. Use for any multi-step task.
---

# Writing plans

A plan is a sequence of small, verifiable steps -- not a wish list.

## Shape

```markdown
# Plan: <goal>

## Context
Why, constraints, what already exists.

## Steps
1. <smallest change that verifies something>  -> verified by: <command>
2. ...

## Risks
What could break, and what would catch it.
```

## Rules

- Each step is independently verifiable: tests, build, or a runnable check.
- Order by dependency; put the risky or unknown step early while it is cheap
  to learn something.
- Prefer many small steps over few large ones. A step you cannot verify is
  two steps.
- Do not plan code you have not read the surroundings of. Read first.
- When executing the plan, update it as you go: mark done, record what you
  learned, revise when reality disagrees. The plan serves the work, not the
  reverse.
