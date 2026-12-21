---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q155.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, solve the matrix equation for $X$.

19. $$\begin{bmatrix}1&-1&1\\2&3&0\\0&2&-1\end{bmatrix}X=\begin{bmatrix}2&-1&5&7&8\\4&0&-3&0&1\\3&5&-7&2&1\end{bmatrix}$$

## Hint

If $AX=B$ and $A$ is invertible, then $X=A^{-1}B$. Multiply the inverse on the left and apply it column by column.

## Solution

Let $A=\begin{bmatrix}1&-1&1\\2&3&0\\0&2&-1\end{bmatrix}$ and $B$ be the $3\times5$ right-hand matrix. Since
$$\det A=1(-3-0)-(-1)(-2-0)+1(4-0)=-3-2+4=-1\neq0,$$
$A$ is invertible, with
$$A^{-1}=\begin{bmatrix}3&-1&3\\-2&1&-2\\-4&2&-5\end{bmatrix},$$
and $X=A^{-1}B$, a $3\times5$ matrix.

For example, the first column of $X$ is
$$A^{-1}\begin{bmatrix}2\\4\\3\end{bmatrix}=\begin{bmatrix}6-4+9\\-4+4-6\\-8+8-15\end{bmatrix}=\begin{bmatrix}11\\-6\\-15\end{bmatrix}.$$

Carrying out the multiplication for all five columns gives
$$X=\begin{bmatrix}11&12&-3&27&26\\-6&-8&1&-18&-17\\-15&-21&9&-38&-35\end{bmatrix}.$$
