---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

20. $A = \begin{bmatrix} 2 & 0 & 3 \\ 0 & 3 & 2 \\ -2 & 0 & -4 \end{bmatrix}$

## Hint

Expand the determinant along the second column, then compute the cofactors and transpose.

## Solution

Expanding along the second column, $\det(A) = 3\begin{vmatrix} 2 & 3 \\ -2 & -4 \end{vmatrix} = 3(-2) = -6 \neq 0$, so $A$ is invertible.

The cofactor matrix is $\begin{bmatrix} -12 & -4 & 6 \\ 0 & -2 & 0 \\ -9 & -4 & 6 \end{bmatrix}$, hence

$$\operatorname{adj}(A) = \begin{bmatrix} -12 & 0 & -9 \\ -4 & -2 & -4 \\ 6 & 0 & 6 \end{bmatrix}.$$

Therefore

$$A^{-1} = \frac{1}{-6}\operatorname{adj}(A) = \begin{bmatrix} 2 & 0 & \frac{3}{2} \\ \frac{2}{3} & \frac{1}{3} & \frac{2}{3} \\ -1 & 0 & -1 \end{bmatrix}.$$
