---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q95.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

15. Which of the following vectors in $R^6$, if any, are parallel to $\mathbf{u} = (-2, 1, 0, 3, 5, 1)$?

a. $(4, 2, 0, 6, 10, 2)$ b. $(4, -2, 0, -6, -10, -2)$ c. $(0, 0, 0, 0, 0, 0)$

## Hint

Two vectors are parallel when one is a scalar multiple of the other. Solve component by component.

## Solution

a. The first component would need $4 = -2k$, so $k = -2$, but the second gives $2 = k$, a contradiction. Not parallel.

b. $k = -2$: $-2(-2, 1, 0, 3, 5, 1) = (4, -2, 0, -6, -10, -2)$. Parallel.

c. The zero vector is a scalar multiple ($0$) of every vector, and the text regards it as parallel to all vectors. Parallel.
