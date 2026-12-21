---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 46
question_label: "4.5 Exercise 15"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q46.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

First show that the set $S = \{A_1, A_2, A_3, A_4\}$ is a basis for $M_{22}$, then express $A$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $A$ relative to $S$.
$$A_1 = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}, \quad A_3 = \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}, \quad A_4 = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}; \qquad A = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$$

## Hint

Flatten the matrices into vectors of $\mathbb{R}^4$. The matrices are upper triangular when flattened in the order $A_4, A_3, A_2, A_1$.

## Solution

Flattening row by row gives $A_1 = (1, 1, 1, 1)$, $A_2 = (0, 1, 1, 1)$, $A_3 = (0, 0, 1, 1)$, and $A_4 = (0, 0, 0, 1)$. These vectors form an upper triangular matrix with $1$'s on the diagonal, so their determinant is $1 \neq 0$ and they are linearly independent. Since four independent vectors in the four-dimensional space $M_{22}$ form a basis, $S$ is a basis.

To express $A = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$, compare entries in
$$c_1A_1 + c_2A_2 + c_3A_3 + c_4A_4 = \begin{bmatrix} c_1 & c_1 + c_2 \\ c_1 + c_2 + c_3 & c_1 + c_2 + c_3 + c_4 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}.$$
From $c_1 = 1$ and $c_1 + c_2 = 0$ we get $c_2 = -1$. Then $c_1 + c_2 + c_3 = 1$ gives $c_3 = 1$, and the last entry gives $c_4 = -1$. Thus
$$A = A_1 - A_2 + A_3 - A_4, \qquad [A]_S = (1, -1, 1, -1).$$
