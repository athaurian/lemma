---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-26, express the matrix and its inverse as products of elementary matrices.

24. $\begin{bmatrix}1&0\\-5&2\end{bmatrix}$

## Hint

Two elementary operations reduce this matrix to $I$.

## Solution

With $E_1=\begin{bmatrix}1&0\\5&1\end{bmatrix}$ (add 5 times row 1 to row 2) and $E_2=\begin{bmatrix}1&0\\0&\frac12\end{bmatrix}$ (multiply row 2 by $\frac12$),
$$E_2E_1\begin{bmatrix}1&0\\-5&2\end{bmatrix}=I.$$
Hence
$$A=E_1^{-1}E_2^{-1}=\begin{bmatrix}1&0\\-5&1\end{bmatrix}\begin{bmatrix}1&0\\0&2\end{bmatrix},\qquad A^{-1}=E_2E_1=\begin{bmatrix}1&0\\0&\frac12\end{bmatrix}\begin{bmatrix}1&0\\5&1\end{bmatrix}.$$
