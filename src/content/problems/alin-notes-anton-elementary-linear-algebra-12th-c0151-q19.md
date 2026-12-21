---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q19.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

19. $A = \begin{bmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{bmatrix}$

## Hint

Compute $\det(A)$ first. If it is nonzero, form the matrix of cofactors, transpose it to get $\operatorname{adj}(A)$, and use $A^{-1} = \frac{1}{\det(A)}\operatorname{adj}(A)$.

## Solution

Expanding along the first row,

$$\det(A) = 2(-3) - 5(-3) + 5(-2) = -1 \neq 0,$$

so $A$ is invertible.

The cofactors are $C_{11} = -3$, $C_{12} = 3$, $C_{13} = -2$, $C_{21} = 5$, $C_{22} = -4$, $C_{23} = 2$, $C_{31} = 5$, $C_{32} = -5$, $C_{33} = 3$, so the matrix of cofactors is $\begin{bmatrix} -3 & 3 & -2 \\ 5 & -4 & 2 \\ 5 & -5 & 3 \end{bmatrix}$. Transposing,

$$\operatorname{adj}(A) = \begin{bmatrix} -3 & 5 & 5 \\ 3 & -4 & -5 \\ -2 & 2 & 3 \end{bmatrix}.$$

Therefore

$$A^{-1} = \frac{1}{-1}\operatorname{adj}(A) = \begin{bmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{bmatrix}.$$
