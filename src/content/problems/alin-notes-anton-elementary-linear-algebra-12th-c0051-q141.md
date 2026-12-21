---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q141.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

5. $$\begin{aligned} x + y + z &= 5 \\ x + y - 4z &= 10 \\ -4x + y + z &= 0 \end{aligned}$$

## Hint

Write the system as $Ax=b$, invert the $3\times3$ coefficient matrix, and apply $x=A^{-1}b$.

## Solution

Here $A=\begin{bmatrix}1&1&1\\1&1&-4\\-4&1&1\end{bmatrix}$ and $b=\begin{bmatrix}5\\10\\0\end{bmatrix}$.

Expanding $\det A$ along the first row:
$$\det A=1(1\cdot1-(-4)\cdot1)-1(1\cdot1-(-4)(-4))+1(1\cdot1-1(-4))=5-(-15)+5=25.$$

Since $\det A=25\neq0$, $A$ is invertible, with
$$A^{-1}=\begin{bmatrix}\frac{1}{5}&0&-\frac{1}{5}\\\frac{3}{5}&\frac{1}{5}&\frac{1}{5}\\\frac{1}{5}&-\frac{1}{5}&0\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}\frac{1}{5}&0&-\frac{1}{5}\\\frac{3}{5}&\frac{1}{5}&\frac{1}{5}\\\frac{1}{5}&-\frac{1}{5}&0\end{bmatrix}\begin{bmatrix}5\\10\\0\end{bmatrix}=\begin{bmatrix}1+0+0\\3+2+0\\1-2+0\end{bmatrix}=\begin{bmatrix}1\\5\\-1\end{bmatrix}.$$

So $x=1$, $y=5$, $z=-1$. Check: $1+5-1=5$, $1+5+4=10$, and $-4+5-1=0$.
