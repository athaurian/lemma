---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 11-12, find matrices $A$, $\mathbf{x}$, and $\mathbf{b}$ that express the given linear system as a single matrix equation $A\mathbf{x}=\mathbf{b}$, and write out this matrix equation.

11. (a) $2x_1 - 3x_2 + 5x_3 = 7$
$9x_1 - x_2 + x_3 = -1$
$x_1 + 5x_2 + 4x_3 = 0$

(b) $4x_1 - 3x_3 + x_4 = 1$
$5x_1 + x_2 - 8x_4 = 3$
$2x_1 - 5x_2 + 9x_3 - x_4 = 0$
$3x_2 - x_3 + 7x_4 = 2$

## Hint

Collect the coefficients of each unknown into the columns of $A$, in the order the unknowns appear.

## Solution

(a) $A=\begin{bmatrix}2&-3&5\\9&-1&1\\1&5&4\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}7\\-1\\0\end{bmatrix}$:
$$\begin{bmatrix}2&-3&5\\9&-1&1\\1&5&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}7\\-1\\0\end{bmatrix}$$

(b) $A=\begin{bmatrix}4&0&-3&1\\5&1&0&-8\\2&-5&9&-1\\0&3&-1&7\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}1\\3\\0\\2\end{bmatrix}$:
$$\begin{bmatrix}4&0&-3&1\\5&1&0&-8\\2&-5&9&-1\\0&3&-1&7\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}=\begin{bmatrix}1\\3\\0\\2\end{bmatrix}$$
