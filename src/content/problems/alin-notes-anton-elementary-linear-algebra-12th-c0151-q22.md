---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q22.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

22. $A = \begin{bmatrix} 2 & 0 & 0 \\ 8 & 1 & 0 \\ -5 & 3 & 6 \end{bmatrix}$

## Hint

The determinant of a triangular matrix is the product of its diagonal entries. Then compute the adjoint.

## Solution

$A$ is lower triangular, so $\det(A) = (2)(1)(6) = 12 \neq 0$ and $A$ is invertible.

The cofactor matrix is $\begin{bmatrix} 6 & -48 & 29 \\ 0 & 12 & -6 \\ 0 & 0 & 2 \end{bmatrix}$, hence

$$\operatorname{adj}(A) = \begin{bmatrix} 6 & 0 & 0 \\ -48 & 12 & 0 \\ 29 & -6 & 2 \end{bmatrix}.$$

Therefore

$$A^{-1} = \frac{1}{12}\operatorname{adj}(A) = \begin{bmatrix} \frac{1}{2} & 0 & 0 \\ -4 & 1 & 0 \\ \frac{29}{12} & -\frac{1}{2} & \frac{1}{6} \end{bmatrix}.$$
