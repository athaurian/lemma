---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q156.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, solve the matrix equation for $X$.

20. $$\begin{bmatrix}-2&0&1\\0&-1&-1\\1&1&-4\end{bmatrix}X=\begin{bmatrix}4&3&2&1\\6&7&8&9\\1&3&7&9\end{bmatrix}$$

## Hint

If $AX=B$ and $A$ is invertible, then $X=A^{-1}B$. Multiply the inverse on the left and apply it column by column.

## Solution

Let $A=\begin{bmatrix}-2&0&1\\0&-1&-1\\1&1&-4\end{bmatrix}$ and $B$ be the $3\times4$ right-hand matrix. Expanding along the first row,
$$\det A=-2(4+1)-0(0+1)+1(0+1)=-10+1=-9\neq0,$$
so $A$ is invertible, with
$$A^{-1}=\frac{1}{9}\begin{bmatrix}-5&-1&-1\\1&-7&2\\-1&-2&-2\end{bmatrix}=\begin{bmatrix}-\frac{5}{9}&-\frac{1}{9}&-\frac{1}{9}\\\frac{1}{9}&-\frac{7}{9}&\frac{2}{9}\\-\frac{1}{9}&-\frac{2}{9}&-\frac{2}{9}\end{bmatrix},$$
and $X=A^{-1}B$, a $3\times4$ matrix.

For example, the first column of $X$ is
$$A^{-1}\begin{bmatrix}4\\6\\1\end{bmatrix}=\frac{1}{9}\begin{bmatrix}-20-6-1\\4-42+2\\-4-12-2\end{bmatrix}=\frac{1}{9}\begin{bmatrix}-27\\-36\\-18\end{bmatrix}=\begin{bmatrix}-3\\-4\\-2\end{bmatrix}.$$

Carrying out the multiplication for all four columns gives
$$X=\begin{bmatrix}-3&-\frac{25}{9}&-\frac{25}{9}&-\frac{23}{9}\\-4&-\frac{40}{9}&-\frac{40}{9}&-\frac{44}{9}\\-2&-\frac{23}{9}&-\frac{32}{9}&-\frac{37}{9}\end{bmatrix}.$$
