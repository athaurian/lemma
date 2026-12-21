---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, verify that $\det(AB) = \det(BA)$ and determine whether the equality $\det(A + B) = \det(A) + \det(B)$ holds.

5. $A = \begin{bmatrix} 2 & 1 & 0 \\ 3 & 4 & 0 \\ 0 & 0 & 2 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & -1 & 3 \\ 7 & 1 & 2 \\ 5 & 0 & 1 \end{bmatrix}$

## Hint

Use the multiplicative property $\det(AB) = \det(A)\det(B)$, and compute $\det(A + B)$ separately from $\det(A) + \det(B)$.

## Solution

Expanding $A$ along its third row gives $\det(A) = 2\begin{vmatrix} 2 & 1 \\ 3 & 4 \end{vmatrix} = 2(8 - 3) = 10$.

For $B$, expanding along the first row gives

$$\det(B) = 1(1 - 0) - (-1)(7 - 10) + 3(0 - 5) = 1 - 3 - 15 = -17.$$

Hence $\det(AB) = \det(A)\det(B) = -170$ and $\det(BA) = \det(B)\det(A) = -170$, so the two products have equal determinants.

For the sum, $A + B = \begin{bmatrix} 3 & 0 & 3 \\ 10 & 5 & 2 \\ 5 & 0 & 3 \end{bmatrix}$, whose determinant is

$$\det(A + B) = 3(15 - 0) - 0 + 3(0 - 25) = 45 - 75 = -30.$$

Since $\det(A) + \det(B) = 10 - 17 = -7 \neq -30$, the equality $\det(A + B) = \det(A) + \det(B)$ does not hold.
