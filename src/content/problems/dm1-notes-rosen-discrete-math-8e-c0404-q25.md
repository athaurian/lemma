---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q25"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 25
question_label: "5.4 #7"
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

7. Give a recursive algorithm for computing $nx$ whenever $n$ is a positive integer and $x$ is an integer, using just addition.

## Hint

Use $nx = x + (n-1)x$, with $1 \cdot x = x$ as the basis case.

## Solution

Since $nx = x + (n-1)x$ and $1 \cdot x = x$, the recursion is

```
procedure mult(n: positive integer, x: integer)
    if n = 1 then return x
    else return x + mult(n - 1, x)
```

Each call replaces the product $nx$ by the product $(n-1)x$ with a smaller first argument, so the algorithm terminates at $n = 1$. It uses only addition.
