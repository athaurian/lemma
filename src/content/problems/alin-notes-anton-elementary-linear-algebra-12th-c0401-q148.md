---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 148
question_label: "7.3 Exercise 32"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q148.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Express the quadratic form $(c_1x_1 + c_2x_2 + \cdots + c_nx_n)^2$ in the matrix notation $x^{T}Ax$, where $A$ is symmetric.

## Hint

Write the sum as an inner product $c^{T}x$ with $c = (c_1, \ldots, c_n)^{T}$, then use $(c^{T}x)^2 = (c^{T}x)(x^{T}c)$.

## Solution

Let $c = (c_1, c_2, \ldots, c_n)^{T}$ and $x = (x_1, x_2, \ldots, x_n)^{T}$. Then
$$(c_1x_1 + \cdots + c_nx_n)^2 = (c^{T}x)^2 = (c^{T}x)(x^{T}c) = x^{T}(cc^{T})x.$$
Thus
$$A = cc^{T} = \begin{bmatrix} c_1^2 & c_1c_2 & \cdots & c_1c_n \\ c_2c_1 & c_2^2 & \cdots & c_2c_n \\ \vdots & \vdots & \ddots & \vdots \\ c_nc_1 & c_nc_2 & \cdots & c_n^2 \end{bmatrix},$$
which is symmetric because $a_{ij} = c_ic_j = a_{ji}$.
