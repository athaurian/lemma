---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q140.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

4. $$\begin{aligned} 5x_1 + 3x_2 + 2x_3 &= 4 \\ 3x_1 + 3x_2 + 2x_3 &= 2 \\ x_2 + x_3 &= 5 \end{aligned}$$

## Hint

Write the system as $Ax=b$, invert the $3\times3$ coefficient matrix, and apply $x=A^{-1}b$. The third equation has coefficient $0$ for $x_1$.

## Solution

Here $A=\begin{bmatrix}5&3&2\\3&3&2\\0&1&1\end{bmatrix}$ and $b=\begin{bmatrix}4\\2\\5\end{bmatrix}$.

Expanding $\det A$ along the third row:
$$\det A=0-1(5\cdot2-2\cdot3)+1(5\cdot3-3\cdot3)=-(10-6)+(15-9)=-4+6=2.$$

Since $\det A=2\neq0$, $A$ is invertible, with
$$A^{-1}=\begin{bmatrix}\frac{1}{2}&-\frac{1}{2}&0\\-\frac{3}{2}&\frac{5}{2}&-2\\\frac{3}{2}&-\frac{5}{2}&3\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}\frac{1}{2}&-\frac{1}{2}&0\\-\frac{3}{2}&\frac{5}{2}&-2\\\frac{3}{2}&-\frac{5}{2}&3\end{bmatrix}\begin{bmatrix}4\\2\\5\end{bmatrix}=\begin{bmatrix}2-1+0\\-6+5-10\\6-5+15\end{bmatrix}=\begin{bmatrix}1\\-11\\16\end{bmatrix}.$$

So $x_1=1$, $x_2=-11$, $x_3=16$. Check: $5-33+32=4$, $3-33+32=2$, and $-11+16=5$.
