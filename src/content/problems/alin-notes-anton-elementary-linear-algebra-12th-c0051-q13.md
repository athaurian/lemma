---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 13-14, express the matrix equation as a system of linear equations.

13. (a) $\begin{bmatrix}5&6&-7\\-1&-2&3\\0&4&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}2\\0\\3\end{bmatrix}$

(b) $\begin{bmatrix}1&1&1\\2&3&0\\5&-3&-6\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}2\\2\\-9\end{bmatrix}$

## Hint

Each row of the matrix, dotted with the vector of unknowns, equals the corresponding entry of the right-hand side.

## Solution

(a) $5x_1+6x_2-7x_3=2$, $-x_1-2x_2+3x_3=0$, $4x_2-x_3=3$.

(b) $x+y+z=2$, $2x+3y=2$, $5x-3y-6z=-9$.
