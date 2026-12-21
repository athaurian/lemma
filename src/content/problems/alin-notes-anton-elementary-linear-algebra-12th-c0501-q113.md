---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q113.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find a $PLU$-decomposition of $A$, and use it to solve the linear system $Ax = b$ by the method of Exercises 11 and 12.

$$A = \begin{bmatrix} 0 & 3 & -2 \\ 1 & 1 & 4 \\ 2 & 2 & 5 \end{bmatrix}, \quad b = \begin{bmatrix} 7 \\ 5 \\ -2 \end{bmatrix}$$

## Hint

The first column has a zero in the pivot position, so interchange rows to bring the largest entry to the top.

## Solution

Interchanging rows 1 and 3 gives $P = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$ and

$$PA = \begin{bmatrix} 2 & 2 & 5 \\ 0 & 3 & -2 \\ 1 & 1 & 4 \end{bmatrix} = LU = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1/2 & 0 & 1 \end{bmatrix}\begin{bmatrix} 2 & 2 & 5 \\ 0 & 3 & -2 \\ 0 & 0 & 3/2 \end{bmatrix}.$$

Now $P^{-1} = P^T = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}$, so $P^{-1}b = (-2, 7, 5)$.

Solve $Ly = (-2, 7, 5)$: $y_1 = -2$, $y_2 = 7$, $\tfrac{1}{2}y_1 + y_3 = 5 \implies y_3 = 6$.

Solve $Ux = y$: $\tfrac{3}{2}x_3 = 6 \implies x_3 = 4$, $3x_2 - 2x_3 = 7 \implies 3x_2 = 15 \implies x_2 = 5$, $2x_1 + 2x_2 + 5x_3 = -2 \implies 2x_1 = -2 - 10 - 20 = -32 \implies x_1 = -16$.

The solution is $x = (-16, 5, 4)$.
