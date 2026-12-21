---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q27.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 24-29, solve by Cramer's rule, where it applies.

27. $x_1 - 3x_2 + x_3 = 4$, $2x_1 - x_2 = -2$, and $4x_1 - 3x_3 = 0$

## Hint

The missing unknowns have coefficient zero, so write the coefficient matrix with those zeros included.

## Solution

$A = \begin{bmatrix} 1 & -3 & 1 \\ 2 & -1 & 0 \\ 4 & 0 & -3 \end{bmatrix}$ and $b = \begin{bmatrix} 4 \\ -2 \\ 0 \end{bmatrix}$. Expanding,

$$\det(A) = 1(3 - 0) - (-3)(-6 - 0) + 1(0 + 4) = 3 - 18 + 4 = -11 \neq 0.$$

The replaced determinants are $\det(A_1) = 30$, $\det(A_2) = 38$, and $\det(A_3) = 40$. Therefore

$$x_1 = -\frac{30}{11}, \qquad x_2 = -\frac{38}{11}, \qquad x_3 = -\frac{40}{11}.$$
