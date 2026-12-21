---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 7–8, find the augmented matrix for the linear system.

a. $$\begin{aligned} -2x_1 &= 6 \\ 3x_1 &= 8 \\ 9x_1 &= -3 \end{aligned}$$

b. $$\begin{aligned} 6x_1 - x_2 + 3x_3 &= 4 \\ 5x_2 - x_3 &= 1 \end{aligned}$$

c. $$\begin{aligned} 2x_2 - 3x_4 + x_5 &= 0 \\ -3x_1 - x_2 + x_3 &= -1 \\ 6x_1 + 2x_2 - x_3 + 2x_4 - 3x_5 &= 6 \end{aligned}$$

## Hint

Fix the order of the unknowns, give each equation one row with a zero for every missing unknown, and append the constant column.

## Solution

a. Only $x_1$ occurs, so the matrix has a single coefficient column:
$$\begin{bmatrix} -2 & 6 \\ 3 & 8 \\ 9 & -3 \end{bmatrix}$$

b. Unknowns $x_1, x_2, x_3$:
$$\begin{bmatrix} 6 & -1 & 3 & 4 \\ 0 & 5 & -1 & 1 \end{bmatrix}$$

c. Unknowns $x_1, x_2, x_3, x_4, x_5$:
$$\begin{bmatrix} 0 & 2 & 0 & -3 & 1 & 0 \\ -3 & -1 & 1 & 0 & 0 & -1 \\ 6 & 2 & -1 & 2 & -3 & 6 \end{bmatrix}$$
