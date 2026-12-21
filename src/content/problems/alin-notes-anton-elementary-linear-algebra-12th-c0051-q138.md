---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q138.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 81)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, solve the system by inverting the coefficient matrix and using Theorem 1.6.2.

2. $$\begin{aligned} 4x_1 - 3x_2 &= -3 \\ 2x_1 - 5x_2 &= 9 \end{aligned}$$

## Hint

Write the system as $Ax=b$, invert the coefficient matrix, and apply $x=A^{-1}b$.

## Solution

Here $A=\begin{bmatrix}4&-3\\2&-5\end{bmatrix}$ and $b=\begin{bmatrix}-3\\9\end{bmatrix}$.

$\det A=4(-5)-(-3)(2)=-20+6=-14$, so
$$A^{-1}=\frac{1}{-14}\begin{bmatrix}-5&3\\-2&4\end{bmatrix}=\begin{bmatrix}\frac{5}{14}&-\frac{3}{14}\\\frac{1}{7}&-\frac{2}{7}\end{bmatrix}.$$

By Theorem 1.6.2,
$$x=A^{-1}b=\begin{bmatrix}\frac{5}{14}&-\frac{3}{14}\\\frac{1}{7}&-\frac{2}{7}\end{bmatrix}\begin{bmatrix}-3\\9\end{bmatrix}=\begin{bmatrix}-\frac{15}{14}-\frac{27}{14}\\-\frac{3}{7}-\frac{18}{7}\end{bmatrix}=\begin{bmatrix}-\frac{42}{14}\\-\frac{21}{7}\end{bmatrix}=\begin{bmatrix}-3\\-3\end{bmatrix}.$$

So $x_1=-3$ and $x_2=-3$. Check: $4(-3)-3(-3)=-3$ and $2(-3)-5(-3)=9$.
