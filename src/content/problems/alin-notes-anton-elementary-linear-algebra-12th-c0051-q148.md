---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q148.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, solve the linear systems. Using the given values for the $b$'s solve the systems together by reducing an appropriate augmented matrix to reduced row echelon form.

12. $$\begin{aligned} x_1 + 3x_2 + 5x_3 &= b_1 \\ -x_1 - 2x_2 &= b_2 \\ 2x_1 + 5x_2 + 4x_3 &= b_3 \end{aligned}$$

i. $b_1=1$, $b_2=0$, $b_3=-1$

ii. $b_1=0$, $b_2=1$, $b_3=1$

iii. $b_1=-1$, $b_2=-1$, $b_3=0$

## Hint

Put the three right-hand side vectors in three extra columns of one augmented matrix and reduce it once to reduced row echelon form.

## Solution

The three systems share the coefficient matrix $A=\begin{bmatrix}1&3&5\\-1&-2&0\\2&5&4\end{bmatrix}$. Reducing the combined augmented matrix
$$\left[\begin{array}{ccc|ccc}1&3&5&1&0&-1\\-1&-2&0&0&1&-1\\2&5&4&-1&1&0\end{array}\right]\longrightarrow\left[\begin{array}{ccc|ccc}1&0&0&18&-23&5\\0&1&0&-9&11&-2\\0&0&1&2&-2&0\end{array}\right]$$
to reduced row echelon form gives the solutions in the last three columns.

i. $x_1=18$, $x_2=-9$, $x_3=2$.

ii. $x_1=-23$, $x_2=11$, $x_3=-2$.

iii. $x_1=5$, $x_2=-2$, $x_3=0$.

Check for i: $18-27+10=1$, $-18+18=0$, and $36-45+8=-1$.

Check for ii: $-23+33-10=0$, $23-22=1$, and $-46+55-8=1$.

Check for iii: $5-6+0=-1$, $-5+4=-1$, and $10-10+0=0$.
