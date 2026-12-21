---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q38.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, solve the system by Gauss–Jordan elimination.

10. Exercise 6

## Hint

Reduce the augmented matrix all the way to reduced row echelon form. A zero row leaves a free variable.

## Solution

Exercise 6 is the system
$$\begin{aligned} 2x_1 + 2x_2 + 2x_3 &= 0 \\ -2x_1 + 5x_2 + 2x_3 &= 1 \\ 8x_1 + x_2 + 4x_3 &= -1 \end{aligned}$$
Gauss–Jordan elimination gives
$$\begin{bmatrix} 1 & 0 & \frac{3}{7} & -\frac{1}{7} \\ 0 & 1 & \frac{4}{7} & \frac{1}{7} \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The variable $x_3$ is free. With $x_3 = t$, $x_2 = \frac{1}{7} - \frac{4t}{7}$ and $x_1 = -\frac{1}{7} - \frac{3t}{7}$.
