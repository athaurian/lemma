---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q59.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, compute the following using the given matrix $A$.

(a) $A^3$
(b) $A^{-3}$
(c) $A^2-2A+I$

20. $A=\begin{bmatrix}2&0\\4&1\end{bmatrix}$

## Hint

$A$ is lower triangular, so its powers stay lower triangular and the diagonal entries are powered.

## Solution

$A^2=\begin{bmatrix}4&0\\12&1\end{bmatrix}$.

(a) $A^3=A^2A=\begin{bmatrix}8&0\\28&1\end{bmatrix}$.

(b) $A^{-1}=\begin{bmatrix}\frac12&0\\-2&1\end{bmatrix}$, so $A^{-2}=\begin{bmatrix}\frac14&0\\-3&1\end{bmatrix}$ and $A^{-3}=A^{-2}A^{-1}=\begin{bmatrix}\frac18&0\\-\frac72&1\end{bmatrix}$.

(c) $A^2-2A+I=\begin{bmatrix}4&0\\12&1\end{bmatrix}-\begin{bmatrix}4&0\\8&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\4&0\end{bmatrix}$.
