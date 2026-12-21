---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 133
question_label: "8.2 Exercise 29"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q133.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, compute $(T_3 \circ T_2 \circ T_1)(x, y)$.

$T_1(x,y) = (-2y, 3x, x-2y)$, $T_2(x,y,z) = (y,z,x)$, $T_3(x,y,z) = (x+z, y-z)$

## Hint

Compose from the inside out: first $T_1$, then $T_2$, then $T_3$.

## Solution

$$T_1(x,y) = (-2y,\ 3x,\ x-2y),$$
$$T_2(-2y,\ 3x,\ x-2y) = (3x,\ x-2y,\ -2y),$$
$$T_3(3x,\ x-2y,\ -2y) = (3x-2y,\ (x-2y)-(-2y)) = (3x-2y,\ x).$$
