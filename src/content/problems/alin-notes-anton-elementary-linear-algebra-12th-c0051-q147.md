---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q147.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, solve the linear systems. Using the given values for the $b$'s solve the systems together by reducing an appropriate augmented matrix to reduced row echelon form.

11. $$\begin{aligned} 4x_1 - 7x_2 &= b_1 \\ x_1 + 2x_2 &= b_2 \end{aligned}$$

i. $b_1=0$, $b_2=1$

ii. $b_1=-4$, $b_2=6$

iii. $b_1=-1$, $b_2=3$

iv. $b_1=-5$, $b_2=1$

## Hint

Put the four right-hand side vectors in four extra columns of one augmented matrix and reduce it once to reduced row echelon form.

## Solution

The four systems share the coefficient matrix $A=\begin{bmatrix}4&-7\\1&2\end{bmatrix}$. Reducing the combined augmented matrix
$$\left[\begin{array}{cc|cccc}4&-7&0&-4&-1&-5\\1&2&1&6&3&1\end{array}\right]\longrightarrow\left[\begin{array}{cc|cccc}1&0&\frac{7}{15}&\frac{34}{15}&\frac{19}{15}&-\frac{1}{5}\\0&1&\frac{4}{15}&\frac{28}{15}&\frac{13}{15}&\frac{3}{5}\end{array}\right]$$
to reduced row echelon form gives the solutions in the last four columns.

i. $x_1=\frac{7}{15}$, $x_2=\frac{4}{15}$.

ii. $x_1=\frac{34}{15}$, $x_2=\frac{28}{15}$.

iii. $x_1=\frac{19}{15}$, $x_2=\frac{13}{15}$.

iv. $x_1=-\frac{1}{5}$, $x_2=\frac{3}{5}$.

Check: for i, $\frac{28}{15}-\frac{28}{15}=0$ and $\frac{7}{15}+\frac{8}{15}=1$. For ii, $\frac{136}{15}-\frac{196}{15}=-4$ and $\frac{34}{15}+\frac{56}{15}=6$. For iii, $\frac{76}{15}-\frac{91}{15}=-1$ and $\frac{19}{15}+\frac{26}{15}=3$. For iv, $-\frac{4}{5}-\frac{21}{5}=-5$ and $-\frac{1}{5}+\frac{6}{5}=1$.
