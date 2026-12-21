---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q98.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Use the method of Example 1 and the $LU$-decomposition

$$\begin{bmatrix} 3 & -6 \\ -2 & 5 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ -2 & 1 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$$

to solve the system

$$3x_1 - 6x_2 = 0$$
$$-2x_1 + 5x_2 = 1$$

## Hint

Write $A = LU$, solve $Ly = b$ by forward substitution, then solve $Ux = y$ by back substitution.

## Solution

With $A = LU$ and $b = (0, 1)$, first solve $Ly = b$:

$$3y_1 = 0 \implies y_1 = 0, \qquad -2y_1 + y_2 = 1 \implies y_2 = 1.$$

Next solve $Ux = y$:

$$x_1 - 2x_2 = 0, \qquad x_2 = 1 \implies x_1 = 2.$$

The solution is $x = (2, 1)$.
