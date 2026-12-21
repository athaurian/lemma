---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q73.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : R^2 \to R^3$ and $T_2 : R^3 \to R^4$ be given by:
$$T_1(x, y) = (x + 2y,\ 0,\ 2x + y)$$
$$T_2(x, y, z) = (3z,\ x - y,\ 3z,\ y - x).$$

(a) Find the standard matrices for $T_1$ and $T_2$.
(b) Find the standard matrices for $T_2 \circ T_1$.
(c) Explain why $T_1 \circ T_2$ is not defined.
(d) Use the matrix found in part (b) to find a formula for $(T_2 \circ T_1)(x, y)$.

## Hint

$T_2 \circ T_1$ is defined because the codomain of $T_1$ matches the domain of $T_2$.

## Solution

(a)
$$[T_1] = \begin{bmatrix} 1 & 2 \\ 0 & 0 \\ 2 & 1 \end{bmatrix},\qquad [T_2] = \begin{bmatrix} 0 & 0 & 3 \\ 1 & -1 & 0 \\ 0 & 0 & 3 \\ -1 & 1 & 0 \end{bmatrix}.$$

(b)
$$[T_2 \circ T_1] = [T_2][T_1] = \begin{bmatrix} 6 & 3 \\ 1 & 2 \\ 6 & 3 \\ -1 & -2 \end{bmatrix}.$$

(c) $T_1 \circ T_2$ would apply $T_2$ first, but the domain of $T_1$ is $R^2$ while $T_2$ outputs vectors in $R^4$: the codomain $R^4$ of $T_2$ does not match the domain $R^2$ of $T_1$. Equivalently, the product $[T_1][T_2]$ of a $3 \times 2$ matrix with a $4 \times 3$ matrix is not defined.

(d) $(T_2 \circ T_1)(x, y) = (6x + 3y,\ x + 2y,\ 6x + 3y,\ -x - 2y)$.
