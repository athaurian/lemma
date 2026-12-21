---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q76.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 37-38, determine whether $A$ is invertible, and if so, find the inverse. [Hint: Solve $AX=I$ for $X$ by equating corresponding entries on the two sides.]

37. $A=\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix}$

## Hint

Reduce $[A\mid I]$ or solve $AX=I$ column by column.

## Solution

The determinant is $1(1)-0+1(1)=2\neq0$, so $A$ is invertible. Row reducing $[A\mid I]$ (or checking $A\cdot\frac12\begin{bmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{bmatrix}=I$) gives
$$A^{-1}=\frac12\begin{bmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{bmatrix}=\begin{bmatrix}\frac12&\frac12&-\frac12\\-\frac12&\frac12&\frac12\\\frac12&-\frac12&\frac12\end{bmatrix}.$$
