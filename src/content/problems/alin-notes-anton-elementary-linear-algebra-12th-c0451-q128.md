---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 128
question_label: "8.2 Exercise 24"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q128.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, compute $(T_2 \circ T_1)(x, y)$.

$T_1(x,y) = (2x, -3y, x+y)$, $T_2(x,y,z) = (x-y, y+z)$

## Hint

Substitute the three outputs of $T_1$ into the two slots of $T_2$.

## Solution

$$(T_2 \circ T_1)(x,y) = T_2(2x, -3y, x+y) = (2x - (-3y),\ -3y + (x+y)) = (2x + 3y,\ x - 2y).$$
