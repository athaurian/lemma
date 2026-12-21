---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, use the following matrices to compute the indicated expression if it is defined.
$$A=\begin{bmatrix}3&0\\-1&2\\1&1\end{bmatrix},\quad B=\begin{bmatrix}4&-1\\0&2\end{bmatrix},\quad C=\begin{bmatrix}1&4&2\\3&1&5\end{bmatrix},\quad D=\begin{bmatrix}1&5&2\\-1&0&1\\3&2&4\end{bmatrix},\quad E=\begin{bmatrix}6&1&3\\-1&1&2\\4&1&3\end{bmatrix}$$

(a) $(2D^T - E)A$
(b) $(4B)C + 2B$
(c) $(-AC)^T + 5D^T$
(d) $(BA^T - 2C)^T$
(e) $B^T(CC^T - A^TA)$
(f) $D^TE^T - (ED)^T$

## Hint

Compute the inner products first, transpose a product by reversing the factors, and check dimensions before adding matrices.

## Solution

(a) $2D^T-E=\begin{bmatrix}-4&-3&3\\11&-1&2\\0&1&5\end{bmatrix}$, so $(2D^T-E)A=\begin{bmatrix}-6&-3\\36&0\\4&7\end{bmatrix}$

(b) $(4B)C$ is $2\times3$ while $2B$ is $2\times2$, so the sum is not defined.

(c) $AC=\begin{bmatrix}3&12&6\\5&-2&8\\4&5&7\end{bmatrix}$, so $(-AC)^T=\begin{bmatrix}-3&-5&-4\\-12&2&-5\\-6&-8&-7\end{bmatrix}$ and $(-AC)^T+5D^T=\begin{bmatrix}2&-10&11\\13&2&5\\4&-3&13\end{bmatrix}$

(d) $BA^T=\begin{bmatrix}12&-6&3\\0&4&2\end{bmatrix}$, so $BA^T-2C=\begin{bmatrix}10&-14&-1\\-6&2&-8\end{bmatrix}$ and the transpose is $\begin{bmatrix}10&-6\\-14&2\\-1&-8\end{bmatrix}$

(e) $CC^T-A^TA=\begin{bmatrix}10&18\\18&30\end{bmatrix}$, so $B^T(CC^T-A^TA)=\begin{bmatrix}40&72\\26&42\end{bmatrix}$

(f) $D^TE^T=(ED)^T$, so $D^TE^T-(ED)^T=0$, the $3\times3$ zero matrix.
