---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, use the method of Example 8 to find the unique solution of the given linear system.

25. $3x_1-2x_2=-1$
$4x_1+5x_2=3$

## Hint

Write the system as $A\mathbf{x}=\mathbf{b}$ and compute $\mathbf{x}=A^{-1}\mathbf{b}$.

## Solution

$A=\begin{bmatrix}3&-2\\4&5\end{bmatrix}$ has determinant $23$, so $A^{-1}=\frac{1}{23}\begin{bmatrix}5&2\\-4&3\end{bmatrix}$. Thus
$$\mathbf{x}=A^{-1}\begin{bmatrix}-1\\3\end{bmatrix}=\frac{1}{23}\begin{bmatrix}1\\13\end{bmatrix}=\begin{bmatrix}\frac{1}{23}\\\frac{13}{23}\end{bmatrix}.$$
