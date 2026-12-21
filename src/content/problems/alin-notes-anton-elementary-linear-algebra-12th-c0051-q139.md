---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q139.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

3. $$\begin{aligned} x_1 + 3x_2 + x_3 &= 4 \\ 2x_1 + 2x_2 + x_3 &= -1 \\ 2x_1 + 3x_2 + x_3 &= 3 \end{aligned}$$

## Hint

Write the system as $Ax=b$, invert the $3\times3$ coefficient matrix, and apply $x=A^{-1}b$.

## Solution

Here $A=\begin{bmatrix}1&3&1\\2&2&1\\2&3&1\end{bmatrix}$ and $b=\begin{bmatrix}4\\-1\\3\end{bmatrix}$.

Expanding $\det A$ along the first row:
$$\det A=1(2\cdot1-1\cdot3)-3(2\cdot1-1\cdot2)+1(2\cdot3-2\cdot2)=(2-3)-3(0)+(6-4)=1.$$

Since $\det A=1\neq0$, $A$ is invertible. Inverting $A$ gives
$$A^{-1}=\begin{bmatrix}-1&0&1\\0&-1&1\\2&3&-4\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}-1&0&1\\0&-1&1\\2&3&-4\end{bmatrix}\begin{bmatrix}4\\-1\\3\end{bmatrix}=\begin{bmatrix}-4+0+3\\0+1+3\\8-3-12\end{bmatrix}=\begin{bmatrix}-1\\4\\-7\end{bmatrix}.$$

So $x_1=-1$, $x_2=4$, $x_3=-7$. Check: $-1+12-7=4$, $-2+8-7=-1$, and $-2+12-7=3$.
