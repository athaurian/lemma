---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, verify that $\det(AB) = \det(BA)$ and determine whether the equality $\det(A + B) = \det(A) + \det(B)$ holds.

6. $A = \begin{bmatrix} -1 & 8 & 2 \\ 1 & 0 & -1 \\ -2 & 2 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & -1 & -4 \\ 1 & 1 & 3 \\ 0 & 3 & -1 \end{bmatrix}$

## Hint

Compute both determinants, use $\det(AB) = \det(A)\det(B)$, and test the sum equality with the single example given.

## Solution

Expanding along the first row,

$$\det(A) = -1(0 + 2) - 8(2 - 2) + 2(2 - 0) = -2 - 0 + 4 = 2.$$

Similarly,

$$\det(B) = 2(-1 - 9) - (-1)(-1 - 0) + (-4)(3 - 0) = -20 - 1 - 12 = -33.$$

Therefore $\det(AB) = 2(-33) = -66 = (-33)(2) = \det(BA)$.

For the sum, $A + B = \begin{bmatrix} 1 & 7 & -2 \\ 2 & 1 & 2 \\ -2 & 5 & 1 \end{bmatrix}$ and

$$\det(A + B) = 1(1 - 10) - 7(2 + 4) + (-2)(10 + 2) = -9 - 42 - 24 = -75.$$

Since $\det(A) + \det(B) = 2 - 33 = -31 \neq -75$, the equality does not hold.
