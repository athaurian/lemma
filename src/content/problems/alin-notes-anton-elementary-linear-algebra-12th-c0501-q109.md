---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q109.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The PLU-decomposition printed in the source for Exercise 12 does not multiply back to A (the last factor is the unit upper triangular factor of U rather than L). The solution uses the corrected PLU with the printed P and U."
---

## Problem

In Exercises 11-12, use the given $PLU$-decomposition of $A$ to solve the linear system $Ax = b$ by rewriting it as $P^{-1}Ax = P^{-1}b$ and solving this system by $LU$-decomposition.

$$b = \begin{bmatrix} 3 \\ 0 \\ 6 \end{bmatrix}, \quad A = \begin{bmatrix} 4 & 1 & 2 \\ 0 & 2 & 1 \\ 8 & 1 & 8 \end{bmatrix}$$

$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 1 & 2 \\ 0 & -1 & 4 \\ 0 & 0 & 9 \end{bmatrix}\begin{bmatrix} 1 & 1/4 & 1/2 \\ 0 & 1 & -4 \\ 0 & 0 & 1 \end{bmatrix} = PLU$$

## Hint

$P^{-1} = P^T = P$ for this permutation. Note that multiplying the three printed factors does not reproduce $A$: with the printed $P$ and $U$, the lower triangular factor is $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & -2 & 1 \end{bmatrix}$.

## Solution

First note that the printed factorization contains a misprint. With

$$P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \quad L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & -2 & 1 \end{bmatrix}, \quad U = \begin{bmatrix} 4 & 1 & 2 \\ 0 & -1 & 4 \\ 0 & 0 & 9 \end{bmatrix},$$

we do have $A = PLU$. Since $P^{-1} = P$, $P^{-1}b = Pb = (3, 6, 0)$.

Solve $Ly = (3, 6, 0)$: $y_1 = 3$, $2y_1 + y_2 = 6 \implies y_2 = 0$, $-2y_2 + y_3 = 0 \implies y_3 = 0$.

Solve $Ux = y$: $9x_3 = 0 \implies x_3 = 0$, $-x_2 + 4x_3 = 0 \implies x_2 = 0$, $4x_1 + x_2 + 2x_3 = 3 \implies x_1 = \frac{3}{4}$.

The solution is $x = \left( \frac{3}{4}, 0, 0 \right)$.
