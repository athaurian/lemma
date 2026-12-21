---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 5
question_label: "5"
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

a. $\begin{bmatrix} 2 & 0 & 0 \\ 3 & -4 & 0 \\ 0 & 1 & 1 \end{bmatrix}$

b. $\begin{bmatrix} 3 & 0 & -2 & 5 \\ 7 & 1 & 4 & -3 \\ 0 & -2 & 1 & 7 \end{bmatrix}$

## Hint

Each row is one equation: the entries before the last column are the coefficients of $x_1, x_2, \dots$ in order, and the last entry is the constant on the right.

## Solution

a. Three columns mean two unknowns, $x_1$ and $x_2$, plus the constant column:
$$\begin{aligned} 2x_1 &= 0 \\ 3x_1 - 4x_2 &= 0 \\ x_2 &= 1 \end{aligned}$$

b. Four columns mean unknowns $x_1, x_2, x_3$:
$$\begin{aligned} 3x_1 - 2x_3 &= 5 \\ 7x_1 + x_2 + 4x_3 &= -3 \\ -2x_2 + x_3 &= 7 \end{aligned}$$
