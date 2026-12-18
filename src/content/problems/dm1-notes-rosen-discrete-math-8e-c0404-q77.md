---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q77"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 77
question_label: "5.5 #4"
points: null
language: "en"
topics:
  - "proof-methods"
  - "inference-rules"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 421)"
rubric_files: []
has_diagram: false
---

## Problem

4. Verify that the program segment

```
if x < y then
    min := x
else
    min := y
```

is correct with respect to the initial assertion T and the final assertion $(x \le y \wedge \min = x) \vee (x > y \wedge \min = y)$.

## Hint

Consider the three cases $x < y$, $x > y$, and $x = y$.

## Solution

Use the rule for if-else statements with $p$ = T and $q = (x \le y \wedge \min = x) \vee (x > y \wedge \min = y)$.

- If $x < y$, the then-branch sets $\min = x$. Then $x \le y$ and $\min = x$, so the first disjunct holds.
- If $x > y$, the else-branch sets $\min = y$. Then $x > y$ and $\min = y$, so the second disjunct holds.
- If $x = y$, the else-branch sets $\min = y = x$. Then $x \le y$ and $\min = x$, so the first disjunct holds.

In every case the final assertion holds, so the segment is correct with respect to T and $q$.
