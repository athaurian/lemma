---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q112.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find a $PLU$-decomposition of $A$, and use it to solve the linear system $Ax = b$ by the method of Exercises 11 and 12.

$$A = \begin{bmatrix} 3 & -1 & 0 \\ 3 & -1 & 1 \\ 0 & 2 & 1 \end{bmatrix}, \quad b = \begin{bmatrix} -2 \\ 1 \\ 4 \end{bmatrix}$$

## Hint

Interchange the second and third rows so the pivot in the second column is nonzero, then reduce without further interchanges.

## Solution

Interchanging rows 2 and 3 gives $P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ and

$$PA = \begin{bmatrix} 3 & -1 & 0 \\ 0 & 2 & 1 \\ 3 & -1 & 1 \end{bmatrix} = LU = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} 3 & -1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 1 \end{bmatrix}.$$

Since $P^{-1} = P$, $P^{-1}b = Pb = (-2, 4, 1)$. Solve $Ly = (-2, 4, 1)$: $y_1 = -2$, $y_2 = 4$, $y_1 + y_3 = 1 \implies y_3 = 3$.

Solve $Ux = y$: $x_3 = 3$, $2x_2 + x_3 = 4 \implies x_2 = \frac{1}{2}$, $3x_1 - x_2 = -2 \implies 3x_1 = -\frac{3}{2} \implies x_1 = -\frac{1}{2}$.

The solution is $x = \left( -\frac{1}{2}, \frac{1}{2}, 3 \right)$.
