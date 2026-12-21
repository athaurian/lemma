---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 102)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–12, find the standard matrix for the transformation defined by the equations.

(a)
$$\begin{aligned} w_1 &= -x_1 + x_2 \\ w_2 &= 3x_1 - 2x_2 \\ w_3 &= 5x_1 - 7x_2 \end{aligned}$$

(b)
$$\begin{aligned} w_1 &= x_1 \\ w_2 &= x_1 + x_2 \\ w_3 &= x_1 + x_2 + x_3 \\ w_4 &= x_1 + x_2 + x_3 + x_4 \end{aligned}$$

## Hint

The standard matrix has the coefficient of $x_j$ in the $j$th column, one row per equation.

## Solution

(a) The coefficient matrix is
$$\begin{bmatrix} -1 & 1 \\ 3 & -2 \\ 5 & -7 \end{bmatrix}$$

(b) The coefficient matrix is the $4 \times 4$ lower triangular matrix
$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 1 \end{bmatrix}$$
