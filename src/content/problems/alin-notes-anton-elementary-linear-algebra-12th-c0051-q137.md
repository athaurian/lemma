---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q137.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

1. $$\begin{aligned} x_1 + x_2 &= 2 \\ 5x_1 + 6x_2 &= 9 \end{aligned}$$

## Hint

Write the system as $Ax=b$, invert the coefficient matrix, and apply $x=A^{-1}b$.

## Solution

The system is $Ax=b$ with $A=\begin{bmatrix}1&1\\5&6\end{bmatrix}$ and $b=\begin{bmatrix}2\\9\end{bmatrix}$.

Since $\det A=1\cdot6-1\cdot5=1$, the matrix $A$ is invertible and
$$A^{-1}=\begin{bmatrix}6&-1\\-5&1\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}6&-1\\-5&1\end{bmatrix}\begin{bmatrix}2\\9\end{bmatrix}=\begin{bmatrix}12-9\\-10+9\end{bmatrix}=\begin{bmatrix}3\\-1\end{bmatrix}.$$

So $x_1=3$ and $x_2=-1$. Check: $3+(-1)=2$ and $5(3)+6(-1)=9$.
