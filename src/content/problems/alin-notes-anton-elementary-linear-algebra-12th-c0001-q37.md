---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q37.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, solve the system by Gauss–Jordan elimination.

9. Exercise 5

## Hint

Reduce the augmented matrix all the way to reduced row echelon form, so the solution can be read off directly.

## Solution

Exercise 5 is the system
$$\begin{aligned} x_1 + x_2 + 2x_3 &= 8 \\ -x_1 - 2x_2 + 3x_3 &= 1 \\ 3x_1 - 7x_2 + 4x_3 &= 10 \end{aligned}$$
with augmented matrix $\begin{bmatrix} 1 & 1 & 2 & 8 \\ -1 & -2 & 3 & 1 \\ 3 & -7 & 4 & 10 \end{bmatrix}$. Gauss–Jordan elimination gives the reduced row echelon form
$$\begin{bmatrix} 1 & 0 & 0 & 3 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 2 \end{bmatrix},$$
so the unique solution is $x_1 = 3$, $x_2 = 1$, $x_3 = 2$.
