---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q56"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 56
question_label: "5.4 #38"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

38. Give a recursive algorithm for finding the string $w^i$, the concatenation of $i$ copies of $w$, when $w$ is a bit string.

## Hint

Use $w^0 = \lambda$ (the empty string) and $w^i = w \cdot w^{i-1}$.

## Solution

```
procedure repeat(w: bit string, i: nonnegative integer)
    if i = 0 then return λ
    else return w , repeat(w, i - 1)
```

The basis case is the empty string, and the recursive step prepends one more copy of $w$ to $i-1$ copies.
