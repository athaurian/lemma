---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find the inverse of each of the following $4\times4$ matrices, where $k_1$, $k_2$, $k_3$, $k_4$, and $k$ are all nonzero.

19. (a) $\begin{bmatrix}k_1&0&0&0\\0&k_2&0&0\\0&0&k_3&0\\0&0&0&k_4\end{bmatrix}$
(b) $\begin{bmatrix}k&1&0&0\\0&1&0&0\\0&0&k&1\\0&0&0&1\end{bmatrix}$

## Hint

For a diagonal matrix invert the diagonal entries. For (b) treat the matrix as two $2\times2$ blocks.

## Solution

(a) $\begin{bmatrix}1/k_1&0&0&0\\0&1/k_2&0&0\\0&0&1/k_3&0\\0&0&0&1/k_4\end{bmatrix}$

(b) The matrix is block diagonal with blocks $\begin{bmatrix}k&1\\0&1\end{bmatrix}$, whose inverse is $\begin{bmatrix}1/k&-1/k\\0&1\end{bmatrix}$, so
$$\begin{bmatrix}1/k&-1/k&0&0\\0&1&0&0\\0&0&1/k&-1/k\\0&0&0&1\end{bmatrix}.$$
