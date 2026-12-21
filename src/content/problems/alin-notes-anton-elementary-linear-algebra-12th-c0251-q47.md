---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 47
question_label: "4.5 Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q47.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

First show that the set $S = \{A_1, A_2, A_3, A_4\}$ is a basis for $M_{22}$, then express $A$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $A$ relative to $S$.
$$A_1 = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}, \quad A_2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}, \quad A_3 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad A_4 = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}; \qquad A = \begin{bmatrix} 6 & 2 \\ 5 & 3 \end{bmatrix}$$

## Hint

Flatten the matrices into vectors of $\mathbb{R}^4$ and check the determinant. Then compare entries of $A$ with $c_1A_1 + c_2A_2 + c_3A_3 + c_4A_4$.

## Solution

Flattening row by row gives $A_1 = (1, 0, 1, 0)$, $A_2 = (1, 1, 0, 0)$, $A_3 = (1, 0, 0, 1)$, and $A_4 = (0, 0, 1, 0)$. The determinant
$$\det\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix} \neq 0,$$
so the four matrices are linearly independent and, being four vectors in the four-dimensional space $M_{22}$, they form a basis.

Now
$$c_1A_1 + c_2A_2 + c_3A_3 + c_4A_4 = \begin{bmatrix} c_1 + c_2 + c_3 & c_2 \\ c_1 + c_4 & c_3 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ 5 & 3 \end{bmatrix}.$$
Thus $c_2 = 2$, $c_3 = 3$, $c_4 = 5 - c_1$, and $c_1 = 6 - 2 - 3 = 1$, so $c_4 = 4$. Hence
$$A = A_1 + 2A_2 + 3A_3 + 4A_4, \qquad [A]_S = (1, 2, 3, 4).$$
