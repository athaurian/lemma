---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q100.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.

$$\begin{bmatrix} 2 & 8 \\ -1 & -1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} -2 \\ -2 \end{bmatrix}$$

## Hint

Reduce the coefficient matrix to row echelon form without row interchanges, recording the multipliers in $L$.

## Solution

Elimination on $A = \begin{bmatrix} 2 & 8 \\ -1 & -1 \end{bmatrix}$: the multiplier is $-1/2$, and $R_2 - (-\tfrac{1}{2})R_1 = (0, 3)$. Hence

$$A = LU = \begin{bmatrix} 1 & 0 \\ -1/2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 8 \\ 0 & 3 \end{bmatrix}.$$

Solve $Ly = b$: $y_1 = -2$, $-\tfrac{1}{2}y_1 + y_2 = -2 \implies 1 + y_2 = -2 \implies y_2 = -3$.

Solve $Ux = y$: $3x_2 = -3 \implies x_2 = -1$, and $2x_1 + 8x_2 = -2 \implies 2x_1 = 6 \implies x_1 = 3$.

The solution is $x = (3, -1)$.
