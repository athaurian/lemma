---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, use the method of Example 8 to find the unique solution of the given linear system.

26. $-x_1+5x_2=4$
$-x_1-3x_2=1$

## Hint

Invert the coefficient matrix and multiply the right-hand side.

## Solution

$A=\begin{bmatrix}-1&5\\-1&-3\end{bmatrix}$ has determinant $8$, so $A^{-1}=\frac18\begin{bmatrix}-3&-5\\1&-1\end{bmatrix}$. Thus
$$\mathbf{x}=A^{-1}\begin{bmatrix}4\\1\end{bmatrix}=\frac18\begin{bmatrix}-17\\3\end{bmatrix}=\begin{bmatrix}-\frac{17}{8}\\\frac{3}{8}\end{bmatrix}.$$
