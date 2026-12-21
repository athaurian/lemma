---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q149.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.

13. $$\begin{aligned} x_1 + 3x_2 &= b_1 \\ -2x_1 + x_2 &= b_2 \end{aligned}$$

## Hint

If the coefficient matrix is invertible, Theorem 1.6.2 guarantees a solution for every right-hand side, so no condition is needed.

## Solution

The coefficient matrix is $A=\begin{bmatrix}1&3\\-2&1\end{bmatrix}$, with
$$\det A=1\cdot1-3(-2)=1+6=7\neq0.$$

Since $\det A\neq0$, $A$ is invertible, and by Theorem 1.6.2 the system $Ax=b$ is consistent for every choice of $b_1$ and $b_2$. So no conditions on the $b_i$'s are needed. The solution is
$$x=A^{-1}b=\frac{1}{7}\begin{bmatrix}1&-3\\2&1\end{bmatrix}\begin{bmatrix}b_1\\b_2\end{bmatrix}=\begin{bmatrix}\frac{b_1-3b_2}{7}\\\frac{2b_1+b_2}{7}\end{bmatrix}.$$
