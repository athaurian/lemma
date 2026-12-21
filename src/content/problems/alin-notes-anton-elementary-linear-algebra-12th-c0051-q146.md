---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q146.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, solve the linear systems. Using the given values for the $b$'s solve the systems together by reducing an appropriate augmented matrix to reduced row echelon form.

10. $$\begin{aligned} -x_1 + 4x_2 + x_3 &= b_1 \\ x_1 + 9x_2 - 2x_3 &= b_2 \\ 6x_1 + 4x_2 - 8x_3 &= b_3 \end{aligned}$$

i. $b_1=0$, $b_2=1$, $b_3=0$

ii. $b_1=-3$, $b_2=4$, $b_3=-5$

## Hint

Form the augmented matrix with both right-hand side vectors as extra columns, $[A\mid b_{\mathrm{i}}\ b_{\mathrm{ii}}]$, and reduce it once to reduced row echelon form.

## Solution

Both systems share the coefficient matrix $A=\begin{bmatrix}-1&4&1\\1&9&-2\\6&4&-8\end{bmatrix}$. Reducing the combined augmented matrix
$$\left[\begin{array}{ccc|cc}-1&4&1&0&-3\\1&9&-2&1&4\\6&4&-8&0&-5\end{array}\right]\longrightarrow\left[\begin{array}{ccc|cc}1&0&0&-18&-\frac{421}{2}\\0&1&0&-1&-\frac{25}{2}\\0&0&1&-14&-\frac{327}{2}\end{array}\right]$$
to reduced row echelon form gives the solutions in the last two columns.

i. $x_1=-18$, $x_2=-1$, $x_3=-14$.

ii. $x_1=-\frac{421}{2}$, $x_2=-\frac{25}{2}$, $x_3=-\frac{327}{2}$.

Check for i: $18-4-14=0$, $-18-9+28=1$, and $-108-4+112=0$.

Check for ii: $\frac{421}{2}-\frac{100}{2}-\frac{327}{2}=-3$, $-\frac{421}{2}-\frac{225}{2}+\frac{654}{2}=4$, and $-\frac{2526}{2}-\frac{100}{2}+\frac{2616}{2}=-5$.
