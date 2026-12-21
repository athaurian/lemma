---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q143.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

7. $$\begin{aligned} 3x_1 + 5x_2 &= b_1 \\ x_1 + 2x_2 &= b_2 \end{aligned}$$

## Hint

The right-hand side is a general vector $b$, so the answer is the symbolic solution $x=A^{-1}b$.

## Solution

Here $A=\begin{bmatrix}3&5\\1&2\end{bmatrix}$ and $b=\begin{bmatrix}b_1\\b_2\end{bmatrix}$.

$\det A=3\cdot2-5\cdot1=6-5=1$, so $A$ is invertible and
$$A^{-1}=\frac{1}{1}\begin{bmatrix}2&-5\\-1&3\end{bmatrix}=\begin{bmatrix}2&-5\\-1&3\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}2&-5\\-1&3\end{bmatrix}\begin{bmatrix}b_1\\b_2\end{bmatrix}=\begin{bmatrix}2b_1-5b_2\\-b_1+3b_2\end{bmatrix}.$$

So $x_1=2b_1-5b_2$ and $x_2=-b_1+3b_2$.
