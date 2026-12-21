---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q22.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
references:
  - kind: example
    label: "Example 6, Section 1.2"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 32
    excerpt: "Use Gauss-Jordan elimination to solve the homogeneous linear system $x_1+3x_2-2x_3+2x_5=0$, $2x_1+6x_2-5x_3-2x_4+4x_5-3x_6=0$, $5x_3+10x_4+15x_6=0$, $2x_1+6x_2+8x_4+4x_5+18x_6=0$. The solution is $x_1=-3r-4s-2t$, $x_2=r$, $x_3=-2s$, $x_4=s$, $x_5=t$, $x_6=0$."
has_diagram: false
---

## Problem

Follow the directions of Exercise 21 for the linear system in Example 6 of Section 1.2.

## Hint

Write the solution vector as a sum of one vector per free variable and factor out each parameter.

## Solution

From Example 6, $x_1=-3r-4s-2t$, $x_2=r$, $x_3=-2s$, $x_4=s$, $x_5=t$, $x_6=0$. Therefore
$$\mathbf{x}=\begin{bmatrix}-3r-4s-2t\\r\\-2s\\s\\t\\0\end{bmatrix}=r\begin{bmatrix}-3\\1\\0\\0\\0\\0\end{bmatrix}+s\begin{bmatrix}-4\\0\\-2\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}-2\\0\\0\\0\\1\\0\end{bmatrix}.$$
