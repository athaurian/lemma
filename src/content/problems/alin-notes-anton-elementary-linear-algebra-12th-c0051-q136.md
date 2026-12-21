---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 35
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q136.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

T1. It can be proved that if the partitioned matrix
$$\begin{bmatrix}A&B\\C&D\end{bmatrix}$$
is invertible, then its inverse is
$$\begin{bmatrix}A^{-1}+A^{-1}B(D-CA^{-1}B)^{-1}CA^{-1}&-A^{-1}B(D-CA^{-1}B)^{-1}\\-(D-CA^{-1}B)^{-1}CA^{-1}&(D-CA^{-1}B)^{-1}\end{bmatrix}$$
provided that all of the inverses on the right side exist. Use this result to find the inverse of the matrix
$$\begin{bmatrix}1&2&1&0\\0&-1&0&1\\0&0&2&0\\0&0&3&3\end{bmatrix}$$

## Hint

Take $A=\begin{bmatrix}1&2\\0&-1\end{bmatrix}$, $B=I_2$, $C=0$, and $D=\begin{bmatrix}2&0\\3&3\end{bmatrix}$, so $D-CA^{-1}B=D$.

## Solution

With $A=\begin{bmatrix}1&2\\0&-1\end{bmatrix}$, $B=I_2$, $C=0$, and $D=\begin{bmatrix}2&0\\3&3\end{bmatrix}$:
$$A^{-1}=\begin{bmatrix}1&2\\0&-1\end{bmatrix},\qquad D^{-1}=\begin{bmatrix}\frac12&0\\-\frac12&\frac13\end{bmatrix}.$$
Since $C=0$, the formula gives
$$\begin{bmatrix}A^{-1}&-A^{-1}D^{-1}\\0&D^{-1}\end{bmatrix}=\begin{bmatrix}1&2&\frac12&-\frac23\\0&-1&-\frac12&\frac13\\0&0&\frac12&0\\0&0&-\frac12&\frac13\end{bmatrix}.$$
