---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q150.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.

14. $$\begin{aligned} 6x_1 - 4x_2 &= b_1 \\ 3x_1 - 2x_2 &= b_2 \end{aligned}$$

## Hint

When the coefficient matrix is singular, reduce the augmented matrix and read the condition from the zero row.

## Solution

The coefficient matrix is $A=\begin{bmatrix}6&-4\\3&-2\end{bmatrix}$, with
$$\det A=6(-2)-(-4)(3)=-12+12=0.$$
So $A$ is not invertible and Theorem 1.6.2 does not apply.

Reducing the augmented matrix (multiply the first row by $\frac{1}{6}$, then subtract $3$ times it from the second row),
$$\left[\begin{array}{cc|c}6&-4&b_1\\3&-2&b_2\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&-\frac{2}{3}&\frac{b_1}{6}\\0&0&b_2-\frac{b_1}{2}\end{array}\right].$$

The last row requires $b_2-\frac{b_1}{2}=0$, so the system is consistent if and only if
$$b_1=2b_2.$$

This is expected because the second equation is exactly half of the first, so the right-hand side must be halved as well.
