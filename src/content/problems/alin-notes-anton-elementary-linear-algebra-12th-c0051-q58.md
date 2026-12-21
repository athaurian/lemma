---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q58.py"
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

19. $A=\begin{bmatrix}3&1\\2&1\end{bmatrix}$

## Hint

Compute $A^2$ first, and use $A^{-3}=(A^{-1})^3$.

## Solution

$A^2=\begin{bmatrix}11&4\\8&3\end{bmatrix}$.

(a) $A^3=A^2A=\begin{bmatrix}41&15\\30&11\end{bmatrix}$.

(b) $A^{-1}=\frac{1}{1}\begin{bmatrix}1&-1\\-2&3\end{bmatrix}$, so $A^{-2}=\begin{bmatrix}3&-4\\-8&11\end{bmatrix}$ and $A^{-3}=A^{-2}A^{-1}=\begin{bmatrix}11&-15\\-30&41\end{bmatrix}$.

(c) $A^2-2A+I=\begin{bmatrix}11&4\\8&3\end{bmatrix}-\begin{bmatrix}6&2\\4&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}6&2\\4&2\end{bmatrix}$.
