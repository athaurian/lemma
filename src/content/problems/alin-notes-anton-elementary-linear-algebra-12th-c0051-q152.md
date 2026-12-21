---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q152.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-17, determine conditions on the $b_i$'s, if any, in order to guarantee that the linear system is consistent.

16. $$\begin{aligned} x_1 - 2x_2 - x_3 &= b_1 \\ -4x_1 + 5x_2 + 2x_3 &= b_2 \\ -4x_1 + 7x_2 + 4x_3 &= b_3 \end{aligned}$$

## Hint

Compute the determinant of the coefficient matrix first. A nonzero determinant settles the question at once.

## Solution

The coefficient matrix is $A=\begin{bmatrix}1&-2&-1\\-4&5&2\\-4&7&4\end{bmatrix}$. Expanding along the first row,
$$\det A=1(20-14)-(-2)(-16+8)+(-1)(-28+20)=6-16+8=-2\neq0.$$

Since $\det A\neq0$, $A$ is invertible, and by Theorem 1.6.2 the system $Ax=b$ is consistent for every right-hand side $b$. So no conditions on the $b_i$'s are needed, and the solution is $x=A^{-1}b$.
