---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q100.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find scalars $c_1$, $c_2$, and $c_3$ for which the equation is satisfied.

20. $c_1(-1, 0, 2) + c_2(2, 2, -2) + c_3(1, -2, 1) = (-6, 12, 4)$

## Hint

Equate components to get a $3 \times 3$ linear system.

## Solution

Equating components:

$$-c_1 + 2c_2 + c_3 = -6, \quad 2c_2 - 2c_3 = 12, \quad 2c_1 - 2c_2 + c_3 = 4.$$

The second equation gives $c_2 = 6 + c_3$. The first gives $c_1 = 18 + 3c_3$. Substituting into the third:

$$2(18 + 3c_3) - 2(6 + c_3) + c_3 = 4 \implies 24 + 5c_3 = 4 \implies c_3 = -4.$$

Hence $c_2 = 2$ and $c_1 = 6$.
