---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 6"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q49"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

22. The matrix in Exercise 6: $\begin{bmatrix} -5 & 1 & 4 \\ 3 & 0 & 2 \\ 1 & -2 & 2 \end{bmatrix}$

## Hint

Compute the determinant, then the nine cofactors, and transpose the cofactor matrix.

## Solution

From Exercise 6, $\det = -48 \neq 0$, so the inverse exists. The cofactor matrix is $\begin{bmatrix} 4 & -4 & -6 \\ -10 & -14 & -9 \\ 2 & 22 & -3 \end{bmatrix}$, so

$$\operatorname{adj}(A) = \begin{bmatrix} 4 & -10 & 2 \\ -4 & -14 & 22 \\ -6 & -9 & -3 \end{bmatrix}, \qquad A^{-1} = -\frac{1}{48}\operatorname{adj}(A) = \begin{bmatrix} -\frac{1}{12} & \frac{5}{24} & -\frac{1}{24} \\ \frac{1}{12} & \frac{7}{24} & -\frac{11}{24} \\ \frac{1}{8} & \frac{3}{16} & \frac{1}{16} \end{bmatrix}.$$
