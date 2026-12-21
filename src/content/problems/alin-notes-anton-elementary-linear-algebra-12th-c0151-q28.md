---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q28.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 24-29, solve by Cramer's rule, where it applies.

28. $-x_1 - 4x_2 + 2x_3 + x_4 = -32$, $2x_1 - x_2 + 7x_3 + 9x_4 = 14$, $-x_1 + x_2 + 3x_3 + x_4 = 11$, and $x_1 - 2x_2 + x_3 - 4x_4 = -4$

## Hint

For a $4 \times 4$ system Cramer's rule needs five $4 \times 4$ determinants. Compute $\det(A)$ first and stop if it is zero.

## Solution

$A = \begin{bmatrix} -1 & -4 & 2 & 1 \\ 2 & -1 & 7 & 9 \\ -1 & 1 & 3 & 1 \\ 1 & -2 & 1 & -4 \end{bmatrix}$ and $b = \begin{bmatrix} -32 \\ 14 \\ 11 \\ -4 \end{bmatrix}$. A cofactor expansion gives

$$\det(A) = -423 \neq 0.$$

Replacing each column in turn by $b$ gives $\det(A_1) = -2115$, $\det(A_2) = -3384$, $\det(A_3) = -1269$, and $\det(A_4) = 423$. Therefore

$$x_1 = 5, \qquad x_2 = 8, \qquad x_3 = 3, \qquad x_4 = -1.$$
