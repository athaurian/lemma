---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q101.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.

$$\begin{bmatrix} -5 & -10 \\ 6 & 5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -10 \\ 19 \end{bmatrix}$$

## Hint

Reduce the coefficient matrix to row echelon form without row interchanges, recording the multipliers in $L$.

## Solution

For $A = \begin{bmatrix} -5 & -10 \\ 6 & 5 \end{bmatrix}$ the multiplier is $-6/5$, and $R_2 - (-\tfrac{6}{5})R_1 = (0, -7)$. Hence

$$A = LU = \begin{bmatrix} 1 & 0 \\ -6/5 & 1 \end{bmatrix}\begin{bmatrix} -5 & -10 \\ 0 & -7 \end{bmatrix}.$$

Solve $Ly = b$: $y_1 = -10$, $-\tfrac{6}{5}(-10) + y_2 = 19 \implies 12 + y_2 = 19 \implies y_2 = 7$.

Solve $Ux = y$: $-7x_2 = 7 \implies x_2 = -1$, and $-5x_1 - 10x_2 = -10 \implies -5x_1 + 10 = -10 \implies x_1 = 4$.

The solution is $x = (4, -1)$.
