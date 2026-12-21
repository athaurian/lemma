---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q60.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q44"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

17. The matrix in Exercise 1: $\begin{bmatrix} -4 & 2 \\ 3 & 3 \end{bmatrix}$

## Hint

For a $2 \times 2$ matrix, $\operatorname{adj}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

## Solution

$\det = (-4)(3) - (2)(3) = -18 \neq 0$, so the inverse exists. The adjoint is $\begin{bmatrix} 3 & -2 \\ -3 & -4 \end{bmatrix}$, hence

$$A^{-1} = \frac{1}{-18}\begin{bmatrix} 3 & -2 \\ -3 & -4 \end{bmatrix} = \begin{bmatrix} -\frac{1}{6} & \frac{1}{9} \\ \frac{1}{6} & \frac{2}{9} \end{bmatrix}.$$
