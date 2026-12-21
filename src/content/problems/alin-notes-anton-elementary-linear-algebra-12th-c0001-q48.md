---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} x_1 + 3x_2 + x_4 &= 0 \\ x_1 + 4x_2 + 2x_3 &= 0 \\ -2x_2 - 2x_3 - x_4 &= 0 \\ 2x_1 - 4x_2 + x_3 + x_4 &= 0 \\ x_1 - 2x_2 - x_3 + x_4 &= 0 \end{aligned}$$

## Hint

This is a homogeneous square-ish system with more equations than unknowns: reduce the augmented matrix and expect only the trivial solution unless a zero row appears.

## Solution

Reducing the augmented matrix gives the identity block
$$\begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
so every variable is a leading variable and the only solution is $x_1 = x_2 = x_3 = x_4 = 0$.
