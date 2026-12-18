---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 27
question_label: "5.4 #9"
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

9. Give a recursive algorithm for finding the sum of the first $n$ odd positive integers.

## Hint

The $n$th odd positive integer is $2n-1$, so the sum is $2n-1$ plus the sum of the first $n-1$ odd integers.

## Solution

```
procedure sum_odds(n: positive integer)
    if n = 1 then return 1
    else return sum_odds(n - 1) + 2n - 1
```

The basis case is the first odd integer, $1$. For $n > 1$, $1 + 3 + \dots + (2n-1) = (1 + 3 + \dots + (2n-3)) + (2n-1)$, which is what the recursive step computes. (Incidentally the sum equals $n^2$.)
