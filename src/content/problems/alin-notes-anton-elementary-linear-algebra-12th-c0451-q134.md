---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 134
question_label: "8.2 Exercise 30"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q134.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, compute $(T_3 \circ T_2 \circ T_1)(x, y)$.

$T_1(x,y) = (x+y, y, -x)$, $T_2(x,y,z) = (0, x+y+z, 3y)$, $T_3(x,y,z) = (3x+2y, 4z-x-3y)$

## Hint

Compose from the inside out.

## Solution

$$T_1(x,y) = (x+y,\ y,\ -x),$$
$$T_2(x+y,\ y,\ -x) = (0,\ (x+y)+y-x,\ 3y) = (0,\ 2y,\ 3y),$$
$$T_3(0,\ 2y,\ 3y) = (3\cdot 0 + 2\cdot 2y,\ 4\cdot 3y - 0 - 3\cdot 2y) = (4y,\ 6y).$$
