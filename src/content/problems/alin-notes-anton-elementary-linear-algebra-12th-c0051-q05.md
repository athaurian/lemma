---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, use the following matrices to compute the indicated expression if it is defined.
$$A=\begin{bmatrix}3&0\\-1&2\\1&1\end{bmatrix},\quad B=\begin{bmatrix}4&-1\\0&2\end{bmatrix},\quad C=\begin{bmatrix}1&4&2\\3&1&5\end{bmatrix},\quad D=\begin{bmatrix}1&5&2\\-1&0&1\\3&2&4\end{bmatrix},\quad E=\begin{bmatrix}6&1&3\\-1&1&2\\4&1&3\end{bmatrix}$$

(a) $AB$
(b) $BA$
(c) $(3E)D$
(d) $(AB)C$
(e) $A(BC)$
(f) $CC^T$
(g) $(DA)^T$
(h) $(C^TB)A^T$
(i) $\operatorname{tr}(DD^T)$
(j) $\operatorname{tr}(4E^T - D)$
(k) $\operatorname{tr}(C^TA^T + 2E^T)$
(l) $\operatorname{tr}((EC^T)^TA)$

## Hint

Multiply rows of the left factor by columns of the right factor, and use $\operatorname{tr}(M^TM)=\sum m_{ij}^2$ for the trace of a product with a transpose.

## Solution

(a) $AB=\begin{bmatrix}12&-3\\-4&5\\4&1\end{bmatrix}$

(b) $BA$ is not defined: $B$ has 2 columns but $A$ has 3 rows.

(c) $3E=\begin{bmatrix}18&3&9\\-3&3&6\\12&3&9\end{bmatrix}$, so $(3E)D=\begin{bmatrix}42&108&75\\12&-3&21\\36&78&63\end{bmatrix}$

(d) Using (a), $(AB)C=\begin{bmatrix}3&45&9\\11&-11&17\\7&17&13\end{bmatrix}$

(e) $BC=\begin{bmatrix}1&15&3\\6&2&10\end{bmatrix}$, so $A(BC)=\begin{bmatrix}3&45&9\\11&-11&17\\7&17&13\end{bmatrix}$, matching (d).

(f) $CC^T=\begin{bmatrix}21&17\\17&35\end{bmatrix}$

(g) $DA=\begin{bmatrix}0&12\\-2&1\\11&8\end{bmatrix}$, so $(DA)^T=\begin{bmatrix}0&-2&11\\12&1&8\end{bmatrix}$

(h) $C^TB=\begin{bmatrix}4&5\\16&-2\\8&8\end{bmatrix}$, so $(C^TB)A^T=\begin{bmatrix}12&6&9\\48&-20&14\\24&8&16\end{bmatrix}$

(i) $\operatorname{tr}(DD^T)$ is the sum of the squares of the entries of $D$: $61$.

(j) $\operatorname{tr}(4E^T-D)=4\operatorname{tr}(E)-\operatorname{tr}(D)=40-5=35$

(k) $\operatorname{tr}(C^TA^T)=\operatorname{tr}((AC)^T)=\operatorname{tr}(AC)=3-2+7=8$ and $\operatorname{tr}(2E^T)=20$, so the total is $28$.

(l) $(EC^T)^T=CE^T$, so $\operatorname{tr}((EC^T)^TA)=\operatorname{tr}(CE^TA)=99$.
