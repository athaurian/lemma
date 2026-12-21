---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q34.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, solve the system by Gaussian elimination.

$$\begin{aligned} 2x_1 + 2x_2 + 2x_3 &= 0 \\ -2x_1 + 5x_2 + 2x_3 &= 1 \\ 8x_1 + x_2 + 4x_3 &= -1 \end{aligned}$$

## Hint

Divide the first row by 2, then clear the first column below the pivot. A row that becomes entirely zero signals a free variable.

## Solution

Start from the augmented matrix and divide row 1 by 2:
$$\begin{bmatrix} 1 & 1 & 1 & 0 \\ -2 & 5 & 2 & 1 \\ 8 & 1 & 4 & -1 \end{bmatrix}.$$
Add 2 times row 1 to row 2 and subtract 8 times row 1 from row 3:
$$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 7 & 4 & 1 \\ 0 & -7 & -4 & -1 \end{bmatrix}.$$
Row 3 is the negative of row 2, so it reduces to a zero row:
$$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 7 & 4 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The variable $x_3$ is free. With $x_3 = t$, the second row gives $x_2 = \frac{1 - 4t}{7}$ and the first gives $x_1 = -x_2 - x_3 = \frac{-1 - 3t}{7}$.

General solution: $x_1 = \frac{-1 - 3t}{7}$, $x_2 = \frac{1 - 4t}{7}$, $x_3 = t$.
