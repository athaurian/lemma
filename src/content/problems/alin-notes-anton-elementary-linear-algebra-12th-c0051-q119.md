---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, find the inverse of the matrix.

18. $\begin{bmatrix}0&0&2&0\\0&0&0&1\\0&-1&3&0\\2&1&5&-3\end{bmatrix}$

## Hint

Reduce $[A\mid I]$ with the inversion algorithm.

## Solution

The determinant is $4\neq0$. Reducing $[A\mid I]$ to $[I\mid A^{-1}]$ gives
$$A^{-1}=\begin{bmatrix}-2&\frac32&\frac12&\frac12\\\frac32&0&-1&0\\\frac12&0&0&0\\0&1&0&0\end{bmatrix}.$$
