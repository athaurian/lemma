---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q40.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, verify that the following matrices and scalars satisfy the stated properties of Theorem 1.4.1.
$$A=\begin{bmatrix}3&-1\\2&4\end{bmatrix},\quad B=\begin{bmatrix}0&2\\1&-4\end{bmatrix},\quad C=\begin{bmatrix}4&1\\-3&-2\end{bmatrix},\quad a=4,\quad b=-7$$

1. (a) The associative law for matrix addition.
(b) The associative law for matrix multiplication.
(c) The left distributive law.
(d) $(a+b)C=aC+bC$

## Hint

Compute both sides of each identity separately and compare.

## Solution

(a) $B+C=\begin{bmatrix}4&3\\-2&-6\end{bmatrix}$ and $A+B=\begin{bmatrix}3&1\\3&0\end{bmatrix}$, so
$$A+(B+C)=\begin{bmatrix}7&2\\0&-2\end{bmatrix}=(A+B)+C.$$

(b) $BC=\begin{bmatrix}-6&-4\\16&9\end{bmatrix}$ and $AB=\begin{bmatrix}-1&10\\4&-12\end{bmatrix}$, so
$$A(BC)=\begin{bmatrix}-34&-21\\52&28\end{bmatrix}=(AB)C.$$

(c) $B+C=\begin{bmatrix}4&3\\-2&-6\end{bmatrix}$, so $A(B+C)=\begin{bmatrix}14&15\\0&-18\end{bmatrix}$. Also $AB+AC=\begin{bmatrix}-1&10\\4&-12\end{bmatrix}+\begin{bmatrix}15&5\\-4&-6\end{bmatrix}=\begin{bmatrix}14&15\\0&-18\end{bmatrix}$.

(d) $a+b=-3$, so $(a+b)C=-3C=\begin{bmatrix}-12&-3\\9&6\end{bmatrix}$, and $aC+bC=\begin{bmatrix}16&4\\-12&-8\end{bmatrix}+\begin{bmatrix}-28&-7\\21&14\end{bmatrix}=\begin{bmatrix}-12&-3\\9&6\end{bmatrix}$.
