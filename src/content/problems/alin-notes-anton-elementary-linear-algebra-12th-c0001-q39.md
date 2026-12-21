---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q39.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, solve the system by Gauss–Jordan elimination.

11. Exercise 7

## Hint

Reduce the augmented matrix all the way to reduced row echelon form. Two zero rows leave two free variables.

## Solution

Exercise 7 is the system
$$\begin{aligned} x - y + 2z - w &= -1 \\ 2x + y - 2z - 2w &= -2 \\ -x + 2y - 4z + w &= 1 \\ 3x - 3w &= -3 \end{aligned}$$
Gauss–Jordan elimination gives
$$\begin{bmatrix} 1 & 0 & 0 & -1 & -1 \\ 0 & 1 & -2 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
The variables $z$ and $w$ are free. The equations $x - w = -1$ and $y - 2z = 0$ give $x = w - 1$, $y = 2z$.
