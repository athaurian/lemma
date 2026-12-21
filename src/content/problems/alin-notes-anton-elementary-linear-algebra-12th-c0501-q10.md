---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q10.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : R^3 \to R^3$ is defined by

$$T(x_1, x_2, x_3) = (x_1 + 2x_2 - x_3, -x_2, x_1 + 7x_3)$$

$B$ is the standard basis, and $B' = \{v_1, v_2, v_3\}$, where

$$v_1 = (1, 0, 0), \quad v_2 = (1, 1, 0), \quad v_3 = (1, 1, 1).$$

## Hint

The columns of $[T]_B$ are the images of $e_1, e_2, e_3$. The transition matrix $P_{B' \to B}$ has the $v_i$ as columns, and it is unit upper triangular, so its inverse is easy to write down.

## Solution

$T(e_1) = (1, 0, 1)$, $T(e_2) = (2, -1, 0)$, and $T(e_3) = (-1, 0, 7)$, hence

$$[T]_B = \begin{bmatrix} 1 & 2 & -1 \\ 0 & -1 & 0 \\ 1 & 0 & 7 \end{bmatrix}.$$

The transition matrix and its inverse are

$$P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \quad P^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$

Therefore

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 2 & -1 \\ 0 & -1 & 0 \\ 1 & 0 & 7 \end{bmatrix} \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 4 & 3 \\ -1 & -2 & -9 \\ 1 & 1 & 8 \end{bmatrix}.$$
