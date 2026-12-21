---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q61.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 158 / book p. 144)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 2"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q45"
has_diagram: false
---

## Problem

In Exercises 17-24, use the adjoint method (Theorem 2.3.6) to find the inverse of the given matrix, if it exists.

18. The matrix in Exercise 2: $\begin{bmatrix} 7 & -1 \\ -2 & -6 \end{bmatrix}$

## Hint

For a $2 \times 2$ matrix, $\operatorname{adj}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

## Solution

$\det = (7)(-6) - (-1)(-2) = -44 \neq 0$, so the inverse exists. The adjoint is $\begin{bmatrix} -6 & 1 \\ 2 & 7 \end{bmatrix}$, hence

$$A^{-1} = \frac{1}{-44}\begin{bmatrix} -6 & 1 \\ 2 & 7 \end{bmatrix} = \begin{bmatrix} \frac{3}{22} & -\frac{1}{44} \\ -\frac{1}{22} & -\frac{7}{44} \end{bmatrix}.$$
