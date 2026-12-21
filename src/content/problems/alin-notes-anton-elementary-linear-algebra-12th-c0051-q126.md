---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-26, express the matrix and its inverse as products of elementary matrices.

25. $\begin{bmatrix}1&0&-2\\0&4&3\\0&0&1\end{bmatrix}$

## Hint

Scale the second row, then clear the entries above the diagonal.

## Solution

The operations
$$E_1=\begin{bmatrix}1&0&0\\0&\frac14&0\\0&0&1\end{bmatrix},\quad E_2=\begin{bmatrix}1&0&2\\0&1&0\\0&0&1\end{bmatrix},\quad E_3=\begin{bmatrix}1&0&0\\0&1&-\frac34\\0&0&1\end{bmatrix}$$
reduce $A$ to $I$ (multiply row 2 by $\frac14$, add 2 times row 3 to row 1, add $-\frac34$ times row 3 to row 2). Hence
$$A=E_1^{-1}E_2^{-1}E_3^{-1}=\begin{bmatrix}1&0&0\\0&4&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&-2\\0&1&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&0\\0&1&\frac34\\0&0&1\end{bmatrix},$$
and
$$A^{-1}=E_3E_2E_1=\begin{bmatrix}1&0&2\\0&\frac14&-\frac34\\0&0&1\end{bmatrix}.$$
