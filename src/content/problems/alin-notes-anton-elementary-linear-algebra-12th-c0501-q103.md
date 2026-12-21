---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q103.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find an $LU$-decomposition of the coefficient matrix, and then use the method of Example 1 to solve the system.

$$\begin{bmatrix} -3 & 12 & -6 \\ 1 & -2 & 2 \\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -33 \\ 7 \\ -1 \end{bmatrix}$$

## Hint

Perform Gaussian elimination without row interchanges and collect the multipliers in $L$.

## Solution

Elimination on $A$: $m_{21} = -1/3$ (giving row 2 $(0, 2, 0)$), $m_{31} = 0$, then $m_{32} = 1/2$ (giving row 3 $(0, 0, 1)$). Hence

$$A = LU = \begin{bmatrix} 1 & 0 & 0 \\ -1/3 & 1 & 0 \\ 0 & 1/2 & 1 \end{bmatrix}\begin{bmatrix} -3 & 12 & -6 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

Solve $Ly = b$ with $b = (-33, 7, -1)$: $y_1 = -33$, $-\tfrac{1}{3}(-33) + y_2 = 7 \implies 11 + y_2 = 7 \implies y_2 = -4$, $\tfrac{1}{2}y_2 + y_3 = -1 \implies -2 + y_3 = -1 \implies y_3 = 1$.

Solve $Ux = y$: $x_3 = 1$, $2x_2 = -4 \implies x_2 = -2$, $-3x_1 + 12x_2 - 6x_3 = -33 \implies -3x_1 - 24 - 6 = -33 \implies x_1 = 1$.

The solution is $x = (1, -2, 1)$.
