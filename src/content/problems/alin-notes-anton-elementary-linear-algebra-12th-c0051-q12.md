---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 11-12, find matrices $A$, $\mathbf{x}$, and $\mathbf{b}$ that express the given linear system as a single matrix equation $A\mathbf{x}=\mathbf{b}$, and write out this matrix equation.

12. (a) $x_1 - 2x_2 + 3x_3 = -3$
$2x_1 + x_2 = 0$
$-3x_2 + 4x_3 = 1$
$x_1 + x_3 = 5$

(b) $3x_1 + 3x_2 + 3x_3 = -3$
$-x_1 - 5x_2 - 2x_3 = 3$
$-4x_2 + x_3 = 0$

## Hint

A missing unknown has coefficient zero, so every equation contributes a full row of $A$.

## Solution

(a) $A=\begin{bmatrix}1&-2&3\\2&1&0\\0&-3&4\\1&0&1\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}-3\\0\\1\\5\end{bmatrix}$:
$$\begin{bmatrix}1&-2&3\\2&1&0\\0&-3&4\\1&0&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}-3\\0\\1\\5\end{bmatrix}$$

(b) $A=\begin{bmatrix}3&3&3\\-1&-5&-2\\0&-4&1\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}-3\\3\\0\end{bmatrix}$:
$$\begin{bmatrix}3&3&3\\-1&-5&-2\\0&-4&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}-3\\3\\0\end{bmatrix}$$
