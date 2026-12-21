---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-26, express the matrix and its inverse as products of elementary matrices.

23. $\begin{bmatrix}-3&1\\2&2\end{bmatrix}$

## Hint

Record the elementary row operations that reduce $A$ to $I$; their matrices multiply to $A^{-1}$.

## Solution

Reducing $A$ to $I$:
$$\begin{bmatrix}-3&1\\2&2\end{bmatrix}\xrightarrow{E_1}\begin{bmatrix}1&5\\2&2\end{bmatrix}\xrightarrow{E_2}\begin{bmatrix}1&5\\0&-8\end{bmatrix}\xrightarrow{E_3}\begin{bmatrix}1&5\\0&1\end{bmatrix}\xrightarrow{E_4}\begin{bmatrix}1&0\\0&1\end{bmatrix},$$
with
$$E_1=\begin{bmatrix}1&2\\0&1\end{bmatrix},\quad E_2=\begin{bmatrix}1&0\\-2&1\end{bmatrix},\quad E_3=\begin{bmatrix}1&0\\0&-\frac18\end{bmatrix},\quad E_4=\begin{bmatrix}1&-5\\0&1\end{bmatrix}.$$
Since $E_4E_3E_2E_1A=I$,
$$A=E_1^{-1}E_2^{-1}E_3^{-1}E_4^{-1}=\begin{bmatrix}1&-2\\0&1\end{bmatrix}\begin{bmatrix}1&0\\2&1\end{bmatrix}\begin{bmatrix}1&0\\0&-8\end{bmatrix}\begin{bmatrix}1&5\\0&1\end{bmatrix},$$
and
$$A^{-1}=E_4E_3E_2E_1=\begin{bmatrix}1&-5\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&-\frac18\end{bmatrix}\begin{bmatrix}1&0\\-2&1\end{bmatrix}\begin{bmatrix}1&2\\0&1\end{bmatrix}.$$
