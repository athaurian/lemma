---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 55
question_label: "7.1 Exercise 6"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, show that the matrix is orthogonal three ways: first by calculating $A^TA$, then by using part (b) of Theorem 7.1.1, and then by using part (c) of Theorem 7.1.1.

6. $A = \begin{bmatrix} 1/3 & 2/3 & 2/3 \\ 2/3 & -2/3 & 1/3 \\ -2/3 & -1/3 & 2/3 \end{bmatrix}$

## Hint

Compute $A^TA$ first. Then verify that the three rows are unit vectors that are pairwise orthogonal, and do the same for the three columns.

## Solution

First,
$$A^TA = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I,$$
so $A$ is orthogonal.

For part (b), the rows are $r_1 = (1/3, 2/3, 2/3)$, $r_2 = (2/3, -2/3, 1/3)$, and $r_3 = (-2/3, -1/3, 2/3)$. Each has norm 1,
$$\|r_1\|^2 = \frac{1+4+4}{9} = 1, \quad \|r_2\|^2 = \frac{4+4+1}{9} = 1, \quad \|r_3\|^2 = \frac{4+1+4}{9} = 1,$$
and
$$r_1\cdot r_2 = \frac{2-4+2}{9} = 0, \quad r_1\cdot r_3 = \frac{-2-2+4}{9} = 0, \quad r_2\cdot r_3 = \frac{-4+2+2}{9} = 0.$$
So the rows form an orthonormal set.

For part (c), the columns are $c_1 = (1/3, 2/3, -2/3)$, $c_2 = (2/3, -2/3, -1/3)$, and $c_3 = (2/3, 1/3, 2/3)$. Again each has norm 1,
$$\|c_1\|^2 = \frac{1+4+4}{9} = 1, \quad \|c_2\|^2 = \frac{4+4+1}{9} = 1, \quad \|c_3\|^2 = \frac{4+1+4}{9} = 1,$$
and
$$c_1\cdot c_2 = \frac{2-4+2}{9} = 0, \quad c_1\cdot c_3 = \frac{2+2-4}{9} = 0, \quad c_2\cdot c_3 = \frac{4-2-2}{9} = 0.$$
So the columns form an orthonormal set as well.
