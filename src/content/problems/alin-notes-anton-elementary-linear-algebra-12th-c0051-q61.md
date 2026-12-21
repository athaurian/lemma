---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q61.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, compute $p(A)$ for the given matrix $A$ and the following polynomials.

(a) $p(x)=x-2$
(b) $p(x)=2x^2-x+1$
(c) $p(x)=x^3-2x+1$

22. $A=\begin{bmatrix}2&0\\4&1\end{bmatrix}$

## Hint

Use the powers $A^2=\begin{bmatrix}4&0\\12&1\end{bmatrix}$ and $A^3=\begin{bmatrix}8&0\\28&1\end{bmatrix}$.

## Solution

(a) $p(A)=A-2I=\begin{bmatrix}0&0\\4&-1\end{bmatrix}$.

(b) $p(A)=2A^2-A+I=\begin{bmatrix}8&0\\24&2\end{bmatrix}-\begin{bmatrix}2&0\\4&1\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}7&0\\20&2\end{bmatrix}$.

(c) $p(A)=A^3-2A+I=\begin{bmatrix}8&0\\28&1\end{bmatrix}-\begin{bmatrix}4&0\\8&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}5&0\\20&0\end{bmatrix}$.
