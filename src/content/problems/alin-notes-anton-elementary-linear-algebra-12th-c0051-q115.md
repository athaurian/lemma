---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q115.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

14. $\begin{bmatrix}\sqrt2&3\sqrt2&0\\-4\sqrt2&\sqrt2&0\\0&0&1\end{bmatrix}$

## Hint

The matrix is block diagonal with a $2\times2$ block and the entry $1$.

## Solution

Write the matrix as $\begin{bmatrix}M&0\\0&1\end{bmatrix}$ with $M=\sqrt2\begin{bmatrix}1&3\\-4&1\end{bmatrix}$. Since $\det M=2(1+12)=26$,
$$M^{-1}=\frac{1}{26}\begin{bmatrix}\sqrt2&-3\sqrt2\\4\sqrt2&\sqrt2\end{bmatrix}=\begin{bmatrix}\frac{\sqrt2}{26}&-\frac{3\sqrt2}{26}\\\frac{2\sqrt2}{13}&\frac{\sqrt2}{26}\end{bmatrix}.$$
Hence
$$A^{-1}=\begin{bmatrix}\frac{\sqrt2}{26}&-\frac{3\sqrt2}{26}&0\\\frac{2\sqrt2}{13}&\frac{\sqrt2}{26}&0\\0&0&1\end{bmatrix}.$$
