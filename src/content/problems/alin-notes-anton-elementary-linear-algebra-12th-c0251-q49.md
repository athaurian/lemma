---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 49
question_label: "4.5 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q49.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

First show that the set $S = \{p_1, p_2, p_3\}$ is a basis for $P_2$, then express $p$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $p$ relative to $S$.
$$p_1 = 1 + 2x + x^2, \quad p_2 = 2 + 9x, \quad p_3 = 3 + 3x + 4x^2; \qquad p = 2 + 17x - 3x^2$$

## Hint

Check that the coefficient matrix is invertible, then solve $p = c_1p_1 + c_2p_2 + c_3p_3$.

## Solution

The coefficient matrix is
$$\begin{bmatrix} 1 & 2 & 3 \\ 2 & 9 & 3 \\ 1 & 0 & 4 \end{bmatrix}, \qquad \det = 1(36) - 2(8 - 3) + 3(0 - 9) = 36 - 10 - 27 = -1 \neq 0,$$
so $S$ is a basis for $P_2$.

Matching coefficients in $c_1p_1 + c_2p_2 + c_3p_3 = p$ gives
$$c_1 + 2c_2 + 3c_3 = 2, \qquad 2c_1 + 9c_2 + 3c_3 = 17, \qquad c_1 + 4c_3 = -3.$$
Solving yields $c_1 = 1$, $c_2 = 2$, $c_3 = -1$. Hence
$$p = p_1 + 2p_2 - p_3, \qquad [p]_S = (1, 2, -1).$$
