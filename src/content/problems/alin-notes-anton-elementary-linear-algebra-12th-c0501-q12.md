---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : R^2 \to R^2$ is the shear in the $x$-direction by a positive factor $k$, $B$ is the standard basis, and $B' = \{v_1, v_2\}$, where

$$v_1 = (k, 1), \quad v_2 = (1, 0).$$

## Hint

$[T]_B = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ and $P_{B' \to B} = \begin{bmatrix} k & 1 \\ 1 & 0 \end{bmatrix}$ with determinant $-1$.

## Solution

The shear in the $x$-direction is $T(x, y) = (x + ky, y)$, so

$$[T]_B = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}.$$

The transition matrix is $P = P_{B' \to B} = \begin{bmatrix} k & 1 \\ 1 & 0 \end{bmatrix}$ with $\det(P) = -1$, hence $P^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & -k \end{bmatrix}$. Therefore

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 0 & 1 \\ 1 & -k \end{bmatrix} \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix} \begin{bmatrix} k & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & -k \end{bmatrix} \begin{bmatrix} 2k & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix},$$

which is a shear in the $y$-direction by the factor $k$.
