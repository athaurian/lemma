---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q60.py"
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

21. $A=\begin{bmatrix}3&1\\2&1\end{bmatrix}$

## Hint

Replace the constant term $a_0$ by $a_0I$ and substitute $A$ for $x$.

## Solution

(a) $p(A)=A-2I=\begin{bmatrix}1&1\\2&-1\end{bmatrix}$.

(b) $A^2=\begin{bmatrix}11&4\\8&3\end{bmatrix}$, so $p(A)=2A^2-A+I=\begin{bmatrix}22&8\\16&6\end{bmatrix}-\begin{bmatrix}3&1\\2&1\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}20&7\\14&6\end{bmatrix}$.

(c) $A^3=\begin{bmatrix}41&15\\30&11\end{bmatrix}$, so $p(A)=A^3-2A+I=\begin{bmatrix}41&15\\30&11\end{bmatrix}-\begin{bmatrix}6&2\\4&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}36&13\\26&10\end{bmatrix}$.
