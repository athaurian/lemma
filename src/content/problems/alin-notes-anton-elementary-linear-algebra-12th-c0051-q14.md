---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 13-14, express the matrix equation as a system of linear equations.

14. (a) $\begin{bmatrix}3&-1&2\\4&3&7\\-2&1&5\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}2\\-1\\4\end{bmatrix}$

(b) $\begin{bmatrix}3&-2&0&1\\5&0&2&-2\\3&1&4&7\\-2&5&1&6\end{bmatrix}\begin{bmatrix}w\\x\\y\\z\end{bmatrix}=\begin{bmatrix}0\\0\\0\\0\end{bmatrix}$

## Hint

Multiply each row of the coefficient matrix by the vector of unknowns and set it equal to the matching right-hand entry.

## Solution

(a) $3x_1-x_2+2x_3=2$, $4x_1+3x_2+7x_3=-1$, $-2x_1+x_2+5x_3=4$.

(b) $3w-2x+z=0$, $5w+2y-2z=0$, $3w+x+4y+7z=0$, $-2w+5x+y+6z=0$.
