---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q121.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find the inverse of each of the following $4\times4$ matrices, where $k_1$, $k_2$, $k_3$, $k_4$, and $k$ are all nonzero.

20. (a) $\begin{bmatrix}0&0&0&k_1\\0&0&k_2&0\\0&k_3&0&0\\k_4&0&0&0\end{bmatrix}$
(b) $\begin{bmatrix}k&0&0&0\\1&k&0&0\\0&1&k&0\\0&0&1&k\end{bmatrix}$

## Hint

In (a) track how the matrix permutes and scales the coordinates. In (b) write the matrix as $k(I+N)$ with $N$ nilpotent.

## Solution

(a) The matrix sends $(x_1,x_2,x_3,x_4)$ to $(k_1x_4,k_2x_3,k_3x_2,k_4x_1)$, so reversing the process,
$$\begin{bmatrix}0&0&0&1/k_4\\0&0&1/k_3&0\\0&1/k_2&0&0\\1/k_1&0&0&0\end{bmatrix}.$$

(b) Write the matrix as $k(I+N)$ with $N=\begin{bmatrix}0&0&0&0\\1/k&0&0&0\\0&1/k&0&0\\0&0&1/k&0\end{bmatrix}$. Since $N^4=0$,
$$(I+N)^{-1}=I-N+N^2-N^3,$$
so
$$\begin{bmatrix}k&0&0&0\\1&k&0&0\\0&1&k&0\\0&0&1&k\end{bmatrix}^{-1}=\frac1k\begin{bmatrix}1&0&0&0\\-\frac1k&1&0&0\\\frac1{k^2}&-\frac1k&1&0\\-\frac1{k^3}&\frac1{k^2}&-\frac1k&1\end{bmatrix}.$$
