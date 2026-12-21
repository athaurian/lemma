---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q03.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, use the following matrices to compute the indicated expression if it is defined.
$$A=\begin{bmatrix}3&0\\-1&2\\1&1\end{bmatrix},\quad B=\begin{bmatrix}4&-1\\0&2\end{bmatrix},\quad C=\begin{bmatrix}1&4&2\\3&1&5\end{bmatrix},\quad D=\begin{bmatrix}1&5&2\\-1&0&1\\3&2&4\end{bmatrix},\quad E=\begin{bmatrix}6&1&3\\-1&1&2\\4&1&3\end{bmatrix}$$

(a) $D + E$
(b) $D - E$
(c) $5A$
(d) $-7C$
(e) $2B - C$
(f) $4E - 2D$
(g) $-3(D + 2E)$
(h) $A - A$
(i) $\operatorname{tr}(D)$
(j) $\operatorname{tr}(D - 3E)$
(k) $4\operatorname{tr}(7B)$
(l) $\operatorname{tr}(A)$

## Hint

Add and subtract entrywise, scale each entry by the scalar, and use $\operatorname{tr}(M)=\sum_i m_{ii}$ only for square matrices.

## Solution

(a) $D+E=\begin{bmatrix}7&6&5\\-2&1&3\\7&3&7\end{bmatrix}$

(b) $D-E=\begin{bmatrix}-5&4&-1\\0&-1&-1\\-1&1&1\end{bmatrix}$

(c) $5A=\begin{bmatrix}15&0\\-5&10\\5&5\end{bmatrix}$

(d) $-7C=\begin{bmatrix}-7&-28&-14\\-21&-7&-35\end{bmatrix}$

(e) $2B - C$ is not defined: $2B$ is $2\times2$ but $C$ is $2\times3$.

(f) $4E-2D=\begin{bmatrix}22&-6&8\\-2&4&6\\10&0&4\end{bmatrix}$

(g) $D+2E=\begin{bmatrix}13&7&8\\-3&2&5\\11&4&10\end{bmatrix}$, so $-3(D+2E)=\begin{bmatrix}-39&-21&-24\\9&-6&-15\\-33&-12&-30\end{bmatrix}$

(h) $A-A=\begin{bmatrix}0&0\\0&0\\0&0\end{bmatrix}$

(i) $\operatorname{tr}(D)=1+0+4=5$

(j) $\operatorname{tr}(E)=6+1+3=10$, so $\operatorname{tr}(D-3E)=5-3\cdot10=-25$

(k) $\operatorname{tr}(B)=4+2=6$, so $4\operatorname{tr}(7B)=4\cdot7\cdot6=168$

(l) $\operatorname{tr}(A)$ is not defined because $A$ is not square.
