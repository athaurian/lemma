---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q127.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-26, express the matrix and its inverse as products of elementary matrices.

26. $\begin{bmatrix}1&1&0\\1&1&1\\0&1&1\end{bmatrix}$

## Hint

Reduce to the identity and record each operation, then reverse the list for $A$ and keep it for $A^{-1}$.

## Solution

The operations
$$E_1=\begin{bmatrix}1&0&0\\-1&1&0\\0&0&1\end{bmatrix},\quad E_2=\begin{bmatrix}1&0&0\\0&0&1\\0&1&0\end{bmatrix},\quad E_3=\begin{bmatrix}1&-1&0\\0&1&0\\0&0&1\end{bmatrix},\quad E_4=\begin{bmatrix}1&0&1\\0&1&0\\0&0&1\end{bmatrix},\quad E_5=\begin{bmatrix}1&0&0\\0&1&-1\\0&0&1\end{bmatrix}$$
(add $-1$ times row 1 to row 2, interchange rows 2 and 3, add $-1$ times row 2 to row 1, add row 3 to row 1, add $-1$ times row 3 to row 2) reduce $A$ to $I$. Hence
$$A=E_1^{-1}E_2^{-1}E_3^{-1}E_4^{-1}E_5^{-1},\qquad A^{-1}=E_5E_4E_3E_2E_1=\begin{bmatrix}0&1&-1\\1&-1&1\\-1&1&0\end{bmatrix}.$$
