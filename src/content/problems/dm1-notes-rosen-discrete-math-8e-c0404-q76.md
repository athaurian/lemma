---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q76"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 76
question_label: "5.5 #3"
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

3. Verify that the program segment

```
x := 2
z := x + y
if y > 0 then
    z := z + 1
else
    z := 0
```

is correct with respect to the initial assertion $y = 3$ and the final assertion $z = 6$.

## Hint

First compute the values before the conditional, then use $y = 3 > 0$.

## Solution

Suppose $y = 3$ initially.

- After $x := 2$ and $z := x + y$ we have $x = 2$ and $z = 2 + 3 = 5$.
- The condition $y > 0$ is true ($3 > 0$), so the then-branch executes and sets $z = 5 + 1 = 6$.

The else-branch is not taken. Hence the final assertion $z = 6$ holds, and the segment is correct with respect to $y = 3$ and $z = 6$.
