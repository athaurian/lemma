---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q72.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : R^2 \to R^4$ and $T_2 : R^4 \to R^3$ be given by:
$$T_1(x, y) = (y,\ x,\ x + y,\ x - y)$$
$$T_2(x, y, z, w) = (x + w,\ y + w,\ z + w).$$

(a) Find the standard matrices for $T_1$ and $T_2$.
(b) Find the standard matrices for $T_2 \circ T_1$.
(c) Explain why $T_1 \circ T_2$ is not defined.
(d) Use the matrix found in part (b) to find a formula for $(T_2 \circ T_1)(x, y)$.

## Hint

$T_2 \circ T_1$ is defined because the codomain of $T_1$ matches the domain of $T_2$.

## Solution

(a)
$$[T_1] = \begin{bmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \\ 1 & -1 \end{bmatrix},\qquad [T_2] = \begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 0 & 1 & 1 \end{bmatrix}.$$

(b)
$$[T_2 \circ T_1] = [T_2][T_1] = \begin{bmatrix} 1 & 0 \\ 2 & -1 \\ 2 & 0 \end{bmatrix}.$$

(c) $T_1 \circ T_2$ would mean applying $T_2$ first, but $T_2$ takes its input in $R^4$ while the domain of $T_1$ is only $R^2$: the codomain $R^3$ of $T_2$ does not match the domain $R^2$ of $T_1$. Equivalently, the product $[T_1][T_2]$ of a $4 \times 2$ matrix with a $3 \times 4$ matrix is not defined.

(d) $(T_2 \circ T_1)(x, y) = (x,\ 2x - y,\ 2x)$.
