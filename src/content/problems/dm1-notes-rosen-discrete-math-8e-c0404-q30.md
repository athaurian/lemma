---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q30"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 30
question_label: "5.4 #12"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 414)"
rubric_files: []
has_diagram: false
---

## Problem

12. Devise a recursive algorithm for finding $x^n \bmod m$ whenever $n$, $x$, and $m$ are positive integers based on the fact that $x^n \bmod m = (x^{n-1} \bmod m \cdot x \bmod m) \bmod m$.

## Hint

Use the given identity to reduce the exponent by one, with $n = 1$ as the basis case.

## Solution

```
procedure mod_power(x, n, m: positive integers)
    if n = 1 then return x mod m
    else return (mod_power(x, n - 1, m) * (x mod m)) mod m
```

For $n = 1$ the value is $x \bmod m$. For $n > 1$, the identity in the problem gives $x^n \bmod m$ from $x^{n-1} \bmod m$, which the recursive call computes, and $x \bmod m$. Keeping every intermediate value reduced modulo $m$ avoids large intermediate products.
