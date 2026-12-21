---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q21.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

21. $A = \begin{bmatrix} 2 & -3 & 5 \\ 0 & 1 & -3 \\ 0 & 0 & 2 \end{bmatrix}$

## Hint

The determinant of a triangular matrix is the product of its diagonal entries. Then compute the adjoint.

## Solution

$A$ is upper triangular, so $\det(A) = (2)(1)(2) = 4 \neq 0$ and $A$ is invertible.

The cofactor matrix is $\begin{bmatrix} 2 & 0 & 0 \\ 6 & 4 & 0 \\ 4 & 6 & 2 \end{bmatrix}$, hence

$$\operatorname{adj}(A) = \begin{bmatrix} 2 & 6 & 4 \\ 0 & 4 & 6 \\ 0 & 0 & 2 \end{bmatrix}.$$

Therefore

$$A^{-1} = \frac{1}{4}\operatorname{adj}(A) = \begin{bmatrix} \frac{1}{2} & \frac{3}{2} & 1 \\ 0 & 1 & \frac{3}{2} \\ 0 & 0 & \frac{1}{2} \end{bmatrix}.$$
