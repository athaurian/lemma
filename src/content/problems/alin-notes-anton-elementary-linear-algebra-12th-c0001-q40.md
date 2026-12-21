---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q40.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–12, solve the system by Gauss–Jordan elimination.

12. Exercise 8

## Hint

Reduce the augmented matrix all the way to reduced row echelon form and watch the last column: a pivot there means inconsistency.

## Solution

Exercise 8 is the system
$$\begin{aligned} -2b + 3c &= 1 \\ 3a + 6b - 3c &= -2 \\ 6a + 6b + 3c &= 5 \end{aligned}$$
Gauss–Jordan elimination gives
$$\begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & -\frac{3}{2} & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
The last row says $0 = 1$, so the system is inconsistent and has no solution.
