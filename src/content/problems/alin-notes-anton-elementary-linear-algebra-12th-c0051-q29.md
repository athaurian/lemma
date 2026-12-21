---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q29.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

29. A matrix $B$ is said to be a *square root* of a matrix $A$ if $BB=A$.

(a) Find two square roots of $A=\begin{bmatrix}2&2\\2&2\end{bmatrix}$.

(b) How many different square roots can you find of $A=\begin{bmatrix}5&0\\0&9\end{bmatrix}$?

(c) Do you think that every $2\times2$ matrix has at least one square root? Explain your reasoning.

## Hint

For a $2\times2$ matrix $B=\begin{bmatrix}p&q\\r&s\end{bmatrix}$, $B^2=\begin{bmatrix}p^2+qr&q(p+s)\\r(p+s)&s^2+qr\end{bmatrix}$.

## Solution

(a) $\begin{bmatrix}1&1\\1&1\end{bmatrix}^2=\begin{bmatrix}2&2\\2&2\end{bmatrix}$ and $\begin{bmatrix}-1&-1\\-1&-1\end{bmatrix}^2=\begin{bmatrix}2&2\\2&2\end{bmatrix}$.

(b) Four square roots: $\begin{bmatrix}\sqrt5&0\\0&3\end{bmatrix}$, $\begin{bmatrix}\sqrt5&0\\0&-3\end{bmatrix}$, $\begin{bmatrix}-\sqrt5&0\\0&3\end{bmatrix}$, $\begin{bmatrix}-\sqrt5&0\\0&-3\end{bmatrix}$. Indeed, for $B=\begin{bmatrix}p&q\\r&s\end{bmatrix}$ the off-diagonal equations $q(p+s)=0$ and $r(p+s)=0$ hold. If $p+s=0$, then $p^2+qr=5$ and $s^2+qr=9$ would give $5=9$, impossible. So $p+s\neq0$, hence $q=r=0$ and $B$ is diagonal with $p=\pm\sqrt5$, $s=\pm3$: exactly four roots.

(c) No. The matrix $\begin{bmatrix}0&1\\0&0\end{bmatrix}$ has no square root. If $B^2=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, then $q(p+s)=1$ forces $p+s\neq0$, so $r(p+s)=0$ gives $r=0$. Then $p^2+qr=p^2=0$ and $s^2+qr=s^2=0$, so $p=s=0$, contradicting $p+s\neq0$.
