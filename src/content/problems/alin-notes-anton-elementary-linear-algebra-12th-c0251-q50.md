---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 50
question_label: "4.5 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q50.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In words, explain why the sets of vectors in parts (a) to (d) are not bases for the indicated vector spaces.

a. $\mathbf{u}_1 = (1, 2)$, $\mathbf{u}_2 = (0, 3)$, $\mathbf{u}_3 = (1, 5)$ for $\mathbb{R}^2$

b. $\mathbf{u}_1 = (-1, 3, 2)$, $\mathbf{u}_2 = (6, 1, 1)$ for $\mathbb{R}^3$

c. $p_1 = 1 + x + x^2$, $p_2 = x$ for $P_2$

d. $A = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 5 & 0 \\ 4 & 2 \end{bmatrix}$, $C = \begin{bmatrix} 3 & 0 \\ 1 & 7 \end{bmatrix}$, $D = \begin{bmatrix} 6 & 0 \\ -1 & 4 \end{bmatrix}$ for $M_{22}$

## Hint

A basis must both span the space and be linearly independent. Count the vectors and compare with the dimension.

## Solution

**a.** There are three vectors in the two-dimensional space $\mathbb{R}^2$, so they must be linearly dependent.

**b.** There are only two vectors in the three-dimensional space $\mathbb{R}^3$, so they cannot span $\mathbb{R}^3$.

**c.** There are only two polynomials in the three-dimensional space $P_2$, so they cannot span $P_2$.

**d.** All four matrices have a zero in the $(1,2)$ entry, so they span only the three-dimensional subspace of matrices of the form $\begin{bmatrix} a & 0 \\ b & c \end{bmatrix}$ and cannot span $M_{22}$.
