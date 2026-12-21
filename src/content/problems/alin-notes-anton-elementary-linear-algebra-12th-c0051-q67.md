---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q67.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, use the method of Example 8 to find the unique solution of the given linear system.

28. $2x_1-2x_2=4$
$x_1+4x_2=4$

## Hint

The coefficient matrix has determinant $10$.

## Solution

$A=\begin{bmatrix}2&-2\\1&4\end{bmatrix}$ has determinant $10$, so $A^{-1}=\frac{1}{10}\begin{bmatrix}4&2\\-1&2\end{bmatrix}$. Thus
$$\mathbf{x}=A^{-1}\begin{bmatrix}4\\4\end{bmatrix}=\frac{1}{10}\begin{bmatrix}24\\4\end{bmatrix}=\begin{bmatrix}\frac{12}{5}\\\frac{2}{5}\end{bmatrix}.$$
