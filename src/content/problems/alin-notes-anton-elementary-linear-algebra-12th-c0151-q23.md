---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q23.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-23, decide whether the matrix is invertible, and if so, use the adjoint method to find its inverse.

23. $A = \begin{bmatrix} 1 & 3 & 1 & 1 \\ 2 & 5 & 2 & 2 \\ 1 & 3 & 8 & 9 \\ 1 & 3 & 2 & 2 \end{bmatrix}$

## Hint

For a $4 \times 4$ matrix the adjoint method needs sixteen cofactors. Compute the determinant first, and note that rows 1 and 2 are nearly proportional.

## Solution

Row operations: $R_2 \to R_2 - 2R_1$ gives $(0, -1, 0, 0)$, $R_3 \to R_3 - R_1$ gives $(0, 0, 7, 8)$, and $R_4 \to R_4 - R_1$ gives $(0, 0, 1, 1)$. The determinant is unchanged by these operations, and expanding along the first column leaves the $3 \times 3$ factor with rows $(-1, 0, 0)$, $(0, 7, 8)$, $(0, 1, 1)$, so

$$\det(A) = 1 \cdot (-1) \cdot \begin{vmatrix} 7 & 8 \\ 1 & 1 \end{vmatrix} = -1 \cdot (-1) = 1.$$

Since $\det(A) = 1 \neq 0$, $A$ is invertible. Computing all sixteen cofactors and transposing gives

$$\operatorname{adj}(A) = \begin{bmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{bmatrix}.$$

Since $\det(A) = 1$,

$$A^{-1} = \operatorname{adj}(A) = \begin{bmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{bmatrix}.$$
