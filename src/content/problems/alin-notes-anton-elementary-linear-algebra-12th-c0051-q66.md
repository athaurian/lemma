---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q66.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, use the method of Example 8 to find the unique solution of the given linear system.

27. $6x_1+x_2=0$
$4x_1-3x_2=-2$

## Hint

The coefficient matrix has determinant $-22$.

## Solution

$A=\begin{bmatrix}6&1\\4&-3\end{bmatrix}$ has determinant $-22$, so $A^{-1}=-\frac{1}{22}\begin{bmatrix}-3&-1\\-4&6\end{bmatrix}=\begin{bmatrix}\frac{3}{22}&\frac{1}{22}\\\frac{2}{11}&-\frac{3}{11}\end{bmatrix}$. Thus
$$\mathbf{x}=A^{-1}\begin{bmatrix}0\\-2\end{bmatrix}=\begin{bmatrix}-\frac{1}{11}\\\frac{6}{11}\end{bmatrix}.$$
