---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q145.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, solve the linear systems. Using the given values for the $b$'s solve the systems together by reducing an appropriate augmented matrix to reduced row echelon form.

9. $$\begin{aligned} x_1 - 5x_2 &= b_1 \\ 3x_1 + 2x_2 &= b_2 \end{aligned}$$

i. $b_1=1$, $b_2=4$

ii. $b_1=-2$, $b_2=5$

## Hint

Form the augmented matrix with both right-hand side vectors as extra columns, $[A\mid b_{\mathrm{i}}\ b_{\mathrm{ii}}]$, and reduce it once to reduced row echelon form.

## Solution

Both systems share the coefficient matrix $A=\begin{bmatrix}1&-5\\3&2\end{bmatrix}$. Reducing the combined augmented matrix
$$\left[\begin{array}{cc|cc}1&-5&1&-2\\3&2&4&5\end{array}\right]\longrightarrow\left[\begin{array}{cc|cc}1&0&\frac{22}{17}&\frac{21}{17}\\0&1&\frac{1}{17}&\frac{11}{17}\end{array}\right]$$
to reduced row echelon form gives the solutions in the last two columns.

i. $x_1=\frac{22}{17}$, $x_2=\frac{1}{17}$.

ii. $x_1=\frac{21}{17}$, $x_2=\frac{11}{17}$.

Check: for i, $\frac{22}{17}-5\cdot\frac{1}{17}=\frac{17}{17}=1$ and $3\cdot\frac{22}{17}+2\cdot\frac{1}{17}=\frac{68}{17}=4$. For ii, $\frac{21}{17}-5\cdot\frac{11}{17}=\frac{-34}{17}=-2$ and $3\cdot\frac{21}{17}+2\cdot\frac{11}{17}=\frac{85}{17}=5$.
