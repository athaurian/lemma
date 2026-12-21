---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 7–8, find the augmented matrix for the linear system.

a. $$\begin{aligned} 3x_1 - 2x_2 &= -1 \\ 4x_1 + 5x_2 &= 3 \\ 7x_1 + 3x_2 &= 2 \end{aligned}$$

b. $$\begin{aligned} 2x_1 + 2x_3 &= 1 \\ 3x_1 - x_2 + 4x_3 &= 7 \\ 6x_1 + x_2 - x_3 &= 0 \end{aligned}$$

## Hint

Pad each row with zeros for the unknowns that do not occur, and place the constants after the last coefficient column.

## Solution

a. $$\begin{bmatrix} 3 & -2 & -1 \\ 4 & 5 & 3 \\ 7 & 3 & 2 \end{bmatrix}$$

b. Unknowns $x_1, x_2, x_3$. The first row has no $x_2$ term and the third row has coefficient $-1$ on $x_3$:
$$\begin{bmatrix} 2 & 0 & 2 & 1 \\ 3 & -1 & 4 & 7 \\ 6 & 1 & -1 & 0 \end{bmatrix}$$
