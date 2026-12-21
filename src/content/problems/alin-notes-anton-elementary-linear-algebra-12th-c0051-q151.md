---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q151.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.

15. $$\begin{aligned} x_1 - 2x_2 + 5x_3 &= b_1 \\ 4x_1 - 5x_2 + 8x_3 &= b_2 \\ -3x_1 + 3x_2 - 3x_3 &= b_3 \end{aligned}$$

## Hint

The coefficient matrix is singular, so reduce the augmented matrix and eliminate below the first pivot to expose a condition on $b_1$, $b_2$, $b_3$.

## Solution

The coefficient matrix is $A=\begin{bmatrix}1&-2&5\\4&-5&8\\-3&3&-3\end{bmatrix}$. Expanding $\det A$ along the first row,
$$\det A=1(15-24)-(-2)(-12+24)+5(12-15)=-9+24-15=0,$$
so $A$ is not invertible and the consistency of the system depends on $b$.

Reducing the augmented matrix with $R_2-4R_1$ and $R_3+3R_1$, then $R_3+R_2$:
$$\left[\begin{array}{ccc|c}1&-2&5&b_1\\4&-5&8&b_2\\-3&3&-3&b_3\end{array}\right]\longrightarrow\left[\begin{array}{ccc|c}1&-2&5&b_1\\0&3&-12&b_2-4b_1\\0&-3&12&b_3+3b_1\end{array}\right]\longrightarrow\left[\begin{array}{ccc|c}1&-2&5&b_1\\0&3&-12&b_2-4b_1\\0&0&0&b_3+b_2-b_1\end{array}\right].$$

The system is consistent exactly when the last row is not a contradiction, that is when
$$b_3+b_2-b_1=0,\quad\text{or}\quad b_1=b_2+b_3.$$
