---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q75"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 75
question_label: "5.5 #2"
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

2. Verify that the program segment

```
if x < 0 then x := 0
```

is correct with respect to the initial assertion T and the final assertion $x \ge 0$.

## Hint

Split into the two cases of the condition: true and false.

## Solution

Use the rule for conditional statements with $p$ = T and $q$ = $x \ge 0$.

- If the condition $x < 0$ is true, the assignment sets $x = 0$, and $0 \ge 0$.
- If the condition is false, then $x \ge 0$ already holds and nothing is executed.

So in both cases the final assertion $x \ge 0$ holds, and the segment is correct with respect to T and $x \ge 0$.
