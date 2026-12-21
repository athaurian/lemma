---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, use the following matrices to compute the indicated expression if it is defined.
$$A=\begin{bmatrix}3&0\\-1&2\\1&1\end{bmatrix},\quad B=\begin{bmatrix}4&-1\\0&2\end{bmatrix},\quad C=\begin{bmatrix}1&4&2\\3&1&5\end{bmatrix},\quad D=\begin{bmatrix}1&5&2\\-1&0&1\\3&2&4\end{bmatrix},\quad E=\begin{bmatrix}6&1&3\\-1&1&2\\4&1&3\end{bmatrix}$$

(a) $2A^T + C$
(b) $D^T - E^T$
(c) $(D - E)^T$
(d) $B^T + 5C^T$
(e) $\tfrac12 C^T - \tfrac14 A$
(f) $B - B^T$
(g) $2E^T - 3D^T$
(h) $(2E^T - 3D^T)^T$
(i) $(CD)E$
(j) $C(BA)$
(k) $\operatorname{tr}(DE^T)$
(l) $\operatorname{tr}(BC)$

## Hint

Transpose turns a product around, $(CD)E$ must be grouped so the inner dimensions match, and the trace of a product of non-square matrices is taken only when the product is square.

## Solution

(a) $2A^T+C=\begin{bmatrix}6&-2&2\\0&4&2\end{bmatrix}+\begin{bmatrix}1&4&2\\3&1&5\end{bmatrix}=\begin{bmatrix}7&2&4\\3&5&7\end{bmatrix}$

(b) $D^T-E^T=\begin{bmatrix}1&-1&3\\5&0&2\\2&1&4\end{bmatrix}-\begin{bmatrix}6&-1&4\\1&1&1\\3&2&3\end{bmatrix}=\begin{bmatrix}-5&0&-1\\4&-1&1\\-1&-1&1\end{bmatrix}$

(c) $D-E=\begin{bmatrix}-5&4&-1\\0&-1&-1\\-1&1&1\end{bmatrix}$, so $(D-E)^T=\begin{bmatrix}-5&0&-1\\4&-1&1\\-1&-1&1\end{bmatrix}$

(d) $B^T$ is $2\times2$ and $5C^T$ is $3\times2$. Not defined.

(e) $\tfrac12C^T-\tfrac14A=\begin{bmatrix}1/2&3/2\\2&1/2\\1&5/2\end{bmatrix}-\begin{bmatrix}3/4&0\\-1/4&1/2\\1/4&1/4\end{bmatrix}=\begin{bmatrix}-1/4&3/2\\9/4&0\\3/4&9/4\end{bmatrix}$

(f) $B-B^T=\begin{bmatrix}4&-1\\0&2\end{bmatrix}-\begin{bmatrix}4&0\\-1&2\end{bmatrix}=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$

(g) $2E^T-3D^T=\begin{bmatrix}12&-2&8\\2&2&2\\6&4&6\end{bmatrix}-\begin{bmatrix}3&-3&9\\15&0&6\\6&3&12\end{bmatrix}=\begin{bmatrix}9&1&-1\\-13&2&-4\\0&1&-6\end{bmatrix}$

(h) By (g), $(2E^T-3D^T)^T=\begin{bmatrix}9&-13&0\\1&2&1\\-1&-4&-6\end{bmatrix}$

(i) $CD=\begin{bmatrix}3&9&14\\17&25&27\end{bmatrix}$, so $(CD)E=\begin{bmatrix}65&26&69\\185&69&182\end{bmatrix}$

(j) $BA$ is not defined since $B$ has 2 columns and $A$ has 3 rows.

(k) $\operatorname{tr}(DE^T)$ equals the sum of the entrywise products of $D$ and $E$: $6+5+6+1+0+2+12+2+12=46$.

(l) $BC$ is $2\times3$, not square, so $\operatorname{tr}(BC)$ is not defined.
