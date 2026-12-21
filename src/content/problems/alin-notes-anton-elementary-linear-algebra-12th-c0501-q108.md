---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q108.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, use the given $PLU$-decomposition of $A$ to solve the linear system $Ax = b$ by rewriting it as $P^{-1}Ax = P^{-1}b$ and solving this system by $LU$-decomposition.

$$b = \begin{bmatrix} 2 \\ 1 \\ 5 \end{bmatrix}, \quad A = \begin{bmatrix} 0 & 1 & 4 \\ 1 & 2 & 2 \\ 3 & 1 & 3 \end{bmatrix}$$

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 3 & -5 & 17 \end{bmatrix}\begin{bmatrix} 1 & 2 & 2 \\ 0 & 1 & 4 \\ 0 & 0 & 1 \end{bmatrix} = PLU$$

## Hint

$P^{-1} = P$ for this permutation, so solve $LUx = Pb$.

## Solution

The permutation matrix $P$ is its own inverse, so $P^{-1}b = Pb = (1, 2, 5)$. Solve $Ly = (1, 2, 5)$:

$$y_1 = 1, \quad y_2 = 2, \quad 3y_1 - 5y_2 + 17y_3 = 5 \implies 3 - 10 + 17y_3 = 5 \implies y_3 = \frac{12}{17}.$$

Solve $Ux = y$:

$$x_3 = \frac{12}{17}, \quad x_2 + 4x_3 = 2 \implies x_2 = -\frac{14}{17}, \quad x_1 + 2x_2 + 2x_3 = 1 \implies x_1 = \frac{21}{17}.$$

The solution is $x = \left( \frac{21}{17}, -\frac{14}{17}, \frac{12}{17} \right)$.
