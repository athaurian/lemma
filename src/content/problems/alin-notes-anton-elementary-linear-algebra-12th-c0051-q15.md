---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find all values of $k$, if any, that satisfy the equation.

15. $[k\ 1\ 1]\begin{bmatrix}1&1&0\\1&0&2\\0&2&-3\end{bmatrix}\begin{bmatrix}k\\1\\1\end{bmatrix}=0$

## Hint

Multiply the row vector by the middle matrix first, then take the dot product with the column vector.

## Solution

The middle product is $\begin{bmatrix}1&1&0\\1&0&2\\0&2&-3\end{bmatrix}\begin{bmatrix}k\\1\\1\end{bmatrix}=\begin{bmatrix}k+1\\k+2\\-1\end{bmatrix}$.

Then $[k\ 1\ 1]\begin{bmatrix}k+1\\k+2\\-1\end{bmatrix}=k(k+1)+(k+2)-1=k^2+2k+1=(k+1)^2$.

Thus $(k+1)^2=0$, so the only value is $k=-1$.
