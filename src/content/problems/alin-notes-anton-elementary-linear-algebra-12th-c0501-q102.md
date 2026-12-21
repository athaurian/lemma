---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q102.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.

$$\begin{bmatrix} 2 & -2 & -2 \\ 0 & -2 & 2 \\ -1 & 5 & 2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -4 \\ -2 \\ 6 \end{bmatrix}$$

## Hint

Perform Gaussian elimination without row interchanges and collect the multipliers in $L$.

## Solution

Elimination on $A$: $m_{21} = 0$, $m_{31} = -1/2$ (giving row 3 $(0, 4, 1)$), then $m_{32} = -2$ (giving row 3 $(0, 0, 5)$). Hence

$$A = LU = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1/2 & -2 & 1 \end{bmatrix}\begin{bmatrix} 2 & -2 & -2 \\ 0 & -2 & 2 \\ 0 & 0 & 5 \end{bmatrix}.$$

Solve $Ly = b$ with $b = (-4, -2, 6)$: $y_1 = -4$, $y_2 = -2$, $-\tfrac{1}{2}(-4) - 2(-2) + y_3 = 6 \implies 2 + 4 + y_3 = 6 \implies y_3 = 0$.

Solve $Ux = y$: $5x_3 = 0 \implies x_3 = 0$, $-2x_2 + 2x_3 = -2 \implies x_2 = 1$, $2x_1 - 2x_2 - 2x_3 = -4 \implies 2x_1 = -2 \implies x_1 = -1$.

The solution is $x = (-1, 1, 0)$.
