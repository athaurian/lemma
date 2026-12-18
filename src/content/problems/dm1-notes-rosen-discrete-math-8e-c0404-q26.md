---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q26"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 26
question_label: "5.4 #8"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)"
rubric_files: []
has_diagram: false
---

## Problem

8. Give a recursive algorithm for finding the sum of the first $n$ positive integers.

## Hint

The sum of the first $n$ positive integers is $n$ plus the sum of the first $n-1$.

## Solution

```
procedure sum(n: positive integer)
    if n = 1 then return 1
    else return n + sum(n - 1)
```

The basis case is $1 = 1$. For $n > 1$, $1 + 2 + \dots + n = n + (1 + 2 + \dots + (n-1))$, which is exactly what the recursive step computes.
