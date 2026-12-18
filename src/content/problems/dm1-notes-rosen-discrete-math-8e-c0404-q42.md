---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q42"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 42
question_label: "5.4 #24"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

24. Devise a recursive algorithm to find $a^{2^n}$, where $a$ is a real number and $n$ is a positive integer. [Hint: Use the equality $a^{2^{n+1}} = (a^{2^n})^2$.]

## Hint

Squaring the previous value raises the exponent from $2^{n-1}$ to $2^n$.

## Solution

```
procedure pow2(a: real number, n: positive integer)
    if n = 1 then return a * a
    else return (pow2(a, n - 1))^2
```

The basis case returns $a^2 = a^{2^1}$. By the hint, $a^{2^n} = (a^{2^{n-1}})^2$, so the recursive call on $n-1$ followed by squaring returns $a^{2^n}$ by induction on $n$.
