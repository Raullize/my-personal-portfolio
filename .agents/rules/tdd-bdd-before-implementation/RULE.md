---
name: tdd-bdd-before-implementation
description: Requires a failing test before production code and refactoring only after the functional tests are green.
document_type: rule
severity: blocking
applies_when:
  - implementing any behavior that can be verified by a test
  - fixing a bug with a reproducible case
  - refactoring code whose functional tests are green
max_lines: 90
---

# TDD / BDD Before Implementation

## Intent

Guarantee that every piece of behavior is specified by a test before the
production code exists, and that cleanup only happens after the behavior is
proven. The test is the executable specification; refactoring is safe only on
green.

## Obligations

1. Write a test that fails for the right reason before writing the production
   code for that behavior.
2. Use the testing framework already present in the project. Do not invent a
   second test stack.
3. Run the test and confirm it fails before implementing. Record the failure.
4. Implement the minimum code that makes the test pass.
5. Run the full suite to prove no regression.
6. Refactor only after the functional/behavioral tests are green, in small
   safe steps, running the suite after each step. The behavior must not change.
7. Refactor only within the scope of the plan/spec. If you find cleanup outside
   that scope, report it and ask; do not refactor silently.
8. Record the test-first and refactor evidence in
   `docs/features/<slug>/delivery.md` (or the equivalent delivery record).

## How to verify

- The delivery evidence records a failing test before the implementation and a
  green suite after it.
- There is a red -> green -> refactor sequence in the execution record.
- The test fails when the implementation is removed.
- After refactoring, the suite is still green and behavior is unchanged.
- Refactoring commits, when present, do not contain behavioral changes.

## Signs of violation

- Production code exists with no test covering it.
- A test was added after the implementation to "make coverage numbers go up".
- The suite was skipped or ignored to merge.
- Refactoring mixed with a behavior change or done while tests were failing.
- Refactoring outside the plan/spec scope, or duplicated/dead code shipped
  without reporting.
