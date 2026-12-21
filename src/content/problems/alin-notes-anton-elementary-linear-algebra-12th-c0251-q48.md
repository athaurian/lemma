---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 48
question_label: "4.5 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

First show that the set $S = \{p_1, p_2, p_3\}$ is a basis for $P_2$, then express $p$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $p$ relative to $S$.
$$p_1 = 1 + x + x^2, \quad p_2 = x + x^2, \quad p_3 = x^2; \qquad p = 7 - x + 2x^2$$

## Hint

The coefficient matrix is upper triangular, so $S$ is a basis. Match coefficients to find the coordinates.

## Solution

The coefficient vectors of $p_1, p_2, p_3$ relative to $1, x, x^2$ form the upper triangular matrix
$$\begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix},$$
whose determinant is $1 \neq 0$. Hence the three polynomials are linearly independent, and three independent vectors in the three-dimensional space $P_2$ form a basis.

Writing $p = c_1p_1 + c_2p_2 + c_3p_3$ and comparing coefficients gives:
$$c_1 = 7, \qquad c_1 + c_2 = -1, \qquad c_1 + c_2 + c_3 = 2.$$
Thus $c_1 = 7$, $c_2 = -8$, and $c_3 = 3$, so
$$p = 7p_1 - 8p_2 + 3p_3, \qquad [p]_S = (7, -8, 3).$$
