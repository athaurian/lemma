---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 64
question_label: "4.5 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q64.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be the subspace of $P_3$ spanned by the vectors
$$p_1 = 1 + 5x - 3x^2 - 11x^3, \quad p_2 = 7 + 4x - x^2 + 2x^3,$$
$$p_3 = 5 + x + 9x^2 + 2x^3, \quad p_4 = 3 - x + 7x^2 + 5x^3$$

a. Find a basis $S$ for $V$.

b. Find the coordinate vector of $p = 19 + 18x - 13x^2 - 10x^3$ relative to the basis $S$ you obtained in part (a).

## Hint

Use the coordinate vectors in $\mathbb{R}^4$ relative to $1, x, x^2, x^3$ and identify the pivot columns.

## Solution

**a.** The coordinate vectors are
$$\mathbf{p}_1 = (1, 5, -3, -11), \quad \mathbf{p}_2 = (7, 4, -1, 2), \quad \mathbf{p}_3 = (5, 1, 9, 2), \quad \mathbf{p}_4 = (3, -1, 7, 5).$$
Reducing the matrix with these as columns gives reduced row echelon form
$$\begin{bmatrix} 1 & 0 & 0 & -\tfrac{1}{3} \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & \tfrac{2}{3} \\ 0 & 0 & 0 & 0 \end{bmatrix},$$
so the rank is $3$ and
$$p_4 = -\tfrac{1}{3}p_1 + \tfrac{2}{3}p_3.$$
A basis for $V$ is $S = \{p_1, p_2, p_3\}$.

**b.** Solving $p = c_1p_1 + c_2p_2 + c_3p_3$ gives $c_1 = \tfrac{4}{3}$, $c_2 = 3$, $c_3 = -\tfrac{2}{3}$, so
$$[p]_S = \left(\tfrac{4}{3}, 3, -\tfrac{2}{3}\right).$$
