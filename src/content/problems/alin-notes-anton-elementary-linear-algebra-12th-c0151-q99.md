---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q99.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find scalars $c_1$, $c_2$, and $c_3$ for which the equation is satisfied.

19. $c_1(1, -1, 0) + c_2(3, 2, 1) + c_3(0, 1, 4) = (-1, 1, 19)$

## Hint

Equate components to get a $3 \times 3$ linear system.

## Solution

Equating components:

$$c_1 + 3c_2 = -1, \quad -c_1 + 2c_2 + c_3 = 1, \quad c_2 + 4c_3 = 19.$$

From the first, $c_1 = -1 - 3c_2$. Substituting into the second gives $1 + 5c_2 + c_3 = 1$, so $c_3 = -5c_2$. Then the third equation gives $c_2 - 20c_2 = 19$, so $c_2 = -1$, $c_3 = 5$, and $c_1 = 2$.
