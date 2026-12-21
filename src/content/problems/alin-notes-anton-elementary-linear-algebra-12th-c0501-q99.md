---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 and the $LU$-decomposition

$$\begin{bmatrix} 3 & -6 & -3 \\ 2 & 0 & 6 \\ -4 & 7 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 0 & 0 \\ 2 & 4 & 0 \\ -4 & -1 & 2 \end{bmatrix}\begin{bmatrix} 1 & -2 & -1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix}$$

to solve the system

$$3x_1 - 6x_2 - 3x_3 = -3$$
$$2x_1 + 6x_3 = -22$$
$$-4x_1 + 7x_2 + 4x_3 = 3$$

## Hint

First solve $Ly = b$ from the top down, then solve $Ux = y$ from the bottom up.

## Solution

Solve $Ly = b$ with $b = (-3, -22, 3)$:

$$3y_1 = -3 \implies y_1 = -1,$$
$$2y_1 + 4y_2 = -22 \implies -2 + 4y_2 = -22 \implies y_2 = -5,$$
$$-4y_1 - y_2 + 2y_3 = 3 \implies 4 + 5 + 2y_3 = 3 \implies y_3 = -3.$$

Solve $Ux = y$:

$$x_3 = -3, \qquad x_2 + 2x_3 = -5 \implies x_2 = 1, \qquad x_1 - 2x_2 - x_3 = -1 \implies x_1 = -2.$$

The solution is $x = (-2, 1, -3)$.
