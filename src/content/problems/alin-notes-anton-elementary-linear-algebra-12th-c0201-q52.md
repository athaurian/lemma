---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 52
question_label: "22"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q52.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Compute the scalar triple product $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w})$.

$$\mathbf{u} = (-1, 2, 4), \quad \mathbf{v} = (3, 4, -2), \quad \mathbf{w} = (-1, 2, 5)$$

## Hint

Compute $\mathbf{v} \times \mathbf{w}$ first, or evaluate the 3 by 3 determinant whose rows are the three vectors.

## Solution

$$\mathbf{v} \times \mathbf{w} = (4 \cdot 5 - (-2) \cdot 2,\ (-2)(-1) - 3 \cdot 5,\ 3 \cdot 2 - 4(-1)) = (24, -13, 10),$$
so $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = (-1)(24) + 2(-13) + 4(10) = -24 - 26 + 40 = -10$.
