---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 170
question_label: "8.3 Exercise 15"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q170.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, determine whether the transformation is an isomorphism from $M_{22}$ to $\mathbb{R}^{4}$.

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} \mapsto \begin{bmatrix} a \\ a+b \\ a+b+c \\ a+b+c+d \end{bmatrix}$$

## Hint

Write the map as a matrix acting on $(a,b,c,d)$.

## Solution

In coordinates the map is multiplication by
$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 1 \end{bmatrix},$$
an upper triangular matrix with determinant $1 \neq 0$. So the map is invertible and **is an isomorphism**.
