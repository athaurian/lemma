---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q85"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 85
question_label: "5.5 #12"
points: null
language: "en"
topics:
  - "proof-methods"
  - "inference-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
---

## Problem

12. This program computes quotients and remainders.

```
r := a
q := 0
while r ≥ d
    r := r − d
    q := q + 1
```

Verify that it is partially correct with respect to the initial assertion "$a$ and $d$ are positive integers" and the final assertion "$q$ and $r$ are integers such that $a = dq + r$ and $0 \le r < d$."

## Hint

Use the invariant $a = dq + r \wedge r \ge 0$.

## Solution

Take the loop invariant $p$: $a = dq + r \wedge r \ge 0$.

- **Initialization.** Before the loop, $r = a \ge 0$ and $q = 0$, so $a = d \cdot 0 + a = dq + r$ and $r \ge 0$. Also $q$ and $r$ are integers.
- **Maintenance.** Suppose $p$ holds and $r \ge d$, so the loop body executes. The new values are $r' = r - d$ and $q' = q + 1$. Then $r' = r - d \ge 0$ because $r \ge d$, and $dq' + r' = d(q+1) + (r-d) = dq + r = a$. So $p$ holds again.
- **Termination.** The loop stops when $r < d$. At that point $p$ gives $a = dq + r$ and $0 \le r < d$, with $q$ and $r$ integers. This is exactly the final assertion.

The loop terminates because $d > 0$ and $r$ decreases by $d$ at each pass. Therefore the program is partially correct, and in fact totally correct, with respect to the given assertions.
