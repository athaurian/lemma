---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 5–6, find a system of linear equations in the unknowns $x_1$, $x_2$, $x_3$, ..., that corresponds to the given augmented matrix.

a. $\begin{bmatrix} 0 & 3 & -1 & -1 & -1 \\ 5 & 2 & 0 & -3 & -6 \end{bmatrix}$

b. $\begin{bmatrix} 3 & 0 & 1 & -4 & 3 \\ -4 & 0 & 4 & 1 & -3 \\ -1 & 3 & 0 & -2 & -9 \\ 0 & 0 & 0 & 1 & -2 \end{bmatrix}$

## Hint

Count the columns: $n+1$ columns means $n$ unknowns. Read each row as one equation and keep a zero coefficient where an unknown is missing.

## Solution

a. Five columns mean unknowns $x_1, x_2, x_3, x_4$:
$$\begin{aligned} 3x_2 - x_3 - x_4 &= -1 \\ 5x_1 + 2x_2 - 3x_4 &= -6 \end{aligned}$$

b. Five columns mean unknowns $x_1, x_2, x_3, x_4$:
$$\begin{aligned} 3x_1 + x_3 - 4x_4 &= 3 \\ -4x_1 + 4x_3 + x_4 &= -3 \\ -x_1 + 3x_2 - 2x_4 &= -9 \\ x_4 &= -2 \end{aligned}$$
