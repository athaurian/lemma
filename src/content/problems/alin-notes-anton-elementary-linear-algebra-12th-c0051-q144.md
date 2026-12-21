---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q144.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

8. $$\begin{aligned} x_1 + 2x_2 + 3x_3 &= b_1 \\ 2x_1 + 5x_2 + 5x_3 &= b_2 \\ 3x_1 + 5x_2 + 8x_3 &= b_3 \end{aligned}$$

## Hint

The right-hand side is a general vector $b$, so the answer is the symbolic solution $x=A^{-1}b$, found from the adjoint of $A$.

## Solution

Here $A=\begin{bmatrix}1&2&3\\2&5&5\\3&5&8\end{bmatrix}$ and $b=\begin{bmatrix}b_1\\b_2\\b_3\end{bmatrix}$.

Expanding $\det A$ along the first row:
$$\det A=1(5\cdot8-5\cdot5)-2(2\cdot8-5\cdot3)+3(2\cdot5-5\cdot3)=(40-25)-2(16-15)+3(10-15)=15-2-15=-2.$$

Since $\det A=-2\neq0$, $A$ is invertible. Its adjoint is
$$\operatorname{adj}A=\begin{bmatrix}15&-1&-5\\-1&-1&1\\-5&1&1\end{bmatrix},$$
so
$$A^{-1}=\frac{1}{-2}\operatorname{adj}A=\begin{bmatrix}-\frac{15}{2}&\frac{1}{2}&\frac{5}{2}\\\frac{1}{2}&\frac{1}{2}&-\frac{1}{2}\\\frac{5}{2}&-\frac{1}{2}&-\frac{1}{2}\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}-\frac{15}{2}&\frac{1}{2}&\frac{5}{2}\\\frac{1}{2}&\frac{1}{2}&-\frac{1}{2}\\\frac{5}{2}&-\frac{1}{2}&-\frac{1}{2}\end{bmatrix}\begin{bmatrix}b_1\\b_2\\b_3\end{bmatrix}=\begin{bmatrix}\frac{-15b_1+b_2+5b_3}{2}\\\frac{b_1+b_2-b_3}{2}\\\frac{5b_1-b_2-b_3}{2}\end{bmatrix}.$$

So $x_1=\frac{-15b_1+b_2+5b_3}{2}$, $x_2=\frac{b_1+b_2-b_3}{2}$, $x_3=\frac{5b_1-b_2-b_3}{2}$.
