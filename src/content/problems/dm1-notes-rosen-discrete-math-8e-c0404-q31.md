---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 31
question_label: "5.4 #13"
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

13. Give a recursive algorithm for finding $n! \bmod m$ whenever $n$ and $m$ are positive integers.

## Hint

Use $n! \bmod m = (n \cdot (n-1)! \bmod m) \bmod m$, with $n = 1$ as the basis case.

## Solution

```
procedure mod_factorial(n, m: positive integers)
    if n = 1 then return 1 mod m
    else return (n * mod_factorial(n - 1, m)) mod m
```

For $n = 1$ the value is $1! \bmod m = 1 \bmod m$. For $n > 1$, $n! = n \cdot (n-1)!$, so reducing the product modulo $m$ gives the stated recursion.
