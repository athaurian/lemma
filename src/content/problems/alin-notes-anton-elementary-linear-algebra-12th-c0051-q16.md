---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find all values of $k$, if any, that satisfy the equation.

16. $[2\ 2\ k]\begin{bmatrix}1&2&0\\2&0&3\\0&3&1\end{bmatrix}\begin{bmatrix}2\\2\\k\end{bmatrix}=0$

## Hint

Compute the matrix-vector product first, then form the quadratic in $k$ given by the dot product.

## Solution

The middle product is $\begin{bmatrix}1&2&0\\2&0&3\\0&3&1\end{bmatrix}\begin{bmatrix}2\\2\\k\end{bmatrix}=\begin{bmatrix}6\\4+3k\\6+k\end{bmatrix}$.

Then $[2\ 2\ k]\begin{bmatrix}6\\4+3k\\6+k\end{bmatrix}=12+2(4+3k)+k(6+k)=k^2+12k+20$.

Since $k^2+12k+20=(k+2)(k+10)$, the values are $k=-2$ and $k=-10$.
