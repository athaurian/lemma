---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q198.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

35. Verify Theorem 1.7.4 for the given matrix $A$.

(a) $A=\begin{bmatrix}2&-1\\-1&3\end{bmatrix}$ (b) $A=\begin{bmatrix}1&-2&3\\-2&1&-7\\3&-7&4\end{bmatrix}$

## Hint

Theorem 1.7.4 says that if $A$ is symmetric and invertible then $A^{-1}$ is symmetric. Compute each inverse and check it equals its own transpose.

## Solution

(a) Here $\det(A)=2\cdot3-(-1)(-1)=5\neq0$, and

$$A^{-1}=\frac{1}{5}\begin{bmatrix}3&1\\1&2\end{bmatrix}=\begin{bmatrix}3/5&1/5\\1/5&2/5\end{bmatrix}$$

which is symmetric, so $A^{-1}=(A^{-1})^T$ as Theorem 1.7.4 predicts.

(b) Expanding along the first row,

$$\det(A)=1(4-49)-(-2)(-8+21)+3(14-3)=-45+26+33=14\neq0$$

The cofactor matrix is $\begin{bmatrix}-45&-13&11\\-13&-5&1\\11&1&-3\end{bmatrix}$, so

$$A^{-1}=\frac{1}{14}\begin{bmatrix}-45&-13&11\\-13&-5&1\\11&1&-3\end{bmatrix}=\begin{bmatrix}-45/14&-13/14&11/14\\-13/14&-5/14&1/14\\11/14&1/14&-3/14\end{bmatrix}$$

which is symmetric, again in agreement with Theorem 1.7.4.
