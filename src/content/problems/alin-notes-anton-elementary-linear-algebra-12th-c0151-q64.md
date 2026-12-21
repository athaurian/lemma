---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 5"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q48"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

21. The matrix in Exercise 5: $\begin{bmatrix} 3 & 0 & -1 \\ 1 & 1 & 1 \\ 0 & 4 & 2 \end{bmatrix}$

## Hint

Compute the determinant, then the nine cofactors, and transpose the cofactor matrix.

## Solution

From Exercise 5, $\det = -10 \neq 0$, so the inverse exists. The cofactor matrix is $\begin{bmatrix} -2 & -2 & 4 \\ -4 & 6 & -12 \\ 1 & -4 & 3 \end{bmatrix}$, so

$$\operatorname{adj}(A) = \begin{bmatrix} -2 & -4 & 1 \\ -2 & 6 & -4 \\ 4 & -12 & 3 \end{bmatrix}, \qquad A^{-1} = -\frac{1}{10}\operatorname{adj}(A) = \begin{bmatrix} \frac{1}{5} & \frac{2}{5} & -\frac{1}{10} \\ \frac{1}{5} & -\frac{3}{5} & \frac{2}{5} \\ -\frac{2}{5} & \frac{6}{5} & -\frac{3}{10} \end{bmatrix}.$$
