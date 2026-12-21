---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q113.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

12. (a) $\begin{bmatrix}\frac15&\frac15&-\frac25\\\frac15&\frac15&\frac1{10}\\\frac15&-\frac45&\frac1{10}\end{bmatrix}$
(b) $\begin{bmatrix}\frac15&\frac15&-\frac25\\\frac25&-\frac35&-\frac3{10}\\\frac15&-\frac45&\frac1{10}\end{bmatrix}$

## Hint

Multiply by $10$ to clear fractions, invert the integer matrix, and rescale.

## Solution

(a) Write $A=\frac1{10}B$ with $B=\begin{bmatrix}2&2&-4\\2&2&1\\2&-8&1\end{bmatrix}$. Row reducing $[B\mid I]$ gives $B^{-1}=\begin{bmatrix}\frac1{10}&\frac3{10}&\frac1{10}\\0&\frac1{10}&-\frac1{10}\\-\frac15&\frac15&0\end{bmatrix}$, hence
$$A^{-1}=10B^{-1}=\begin{bmatrix}1&3&1\\0&1&-1\\-2&2&0\end{bmatrix}.$$

(b) With $B=10A=\begin{bmatrix}2&2&-4\\4&-6&-3\\2&-8&1\end{bmatrix}$ we get $\det(B)=0$, hence $\det(A)=0$ and the matrix is not invertible.
