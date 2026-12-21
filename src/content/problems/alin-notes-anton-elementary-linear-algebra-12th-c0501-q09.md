---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q09.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : R^3 \to R^3$ is defined by

$$T(x_1, x_2, x_3) = (-2x_1 - x_2, x_1 + x_3, x_2)$$

$B$ is the standard basis, and $B' = \{v_1, v_2, v_3\}$, where

$$v_1 = (-2, 1, 0), \quad v_2 = (-1, 0, 1), \quad v_3 = (0, 1, 0).$$

## Hint

Build $[T]_B$ from the images of the standard basis vectors, then conjugate by $P = P_{B' \to B}$.

## Solution

The columns of $[T]_B$ are $T(e_1) = (-2, 1, 0)$, $T(e_2) = (-1, 0, 1)$, and $T(e_3) = (0, 1, 0)$:

$$[T]_B = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$

The same vectors form the columns of $P = P_{B' \to B}$, so $[T]_B = P$. Then

$$[T]_{B'} = P^{-1}[T]_B P = P^{-1}PP = P = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$
