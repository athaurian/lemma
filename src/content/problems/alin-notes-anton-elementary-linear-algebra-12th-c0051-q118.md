---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, find the inverse of the matrix.

17. $\begin{bmatrix}2&-4&0&0\\1&2&12&0\\0&0&2&0\\0&-1&-4&-5\end{bmatrix}$

## Hint

Reduce $[A\mid I]$ with the inversion algorithm.

## Solution

The determinant is $-80\neq0$. Reducing $[A\mid I]$ to $[I\mid A^{-1}]$ gives
$$A^{-1}=\begin{bmatrix}\frac14&\frac12&-3&0\\-\frac18&\frac14&-\frac32&0\\0&0&\frac12&0\\\frac1{40}&-\frac1{20}&-\frac1{10}&-\frac15\end{bmatrix}.$$
