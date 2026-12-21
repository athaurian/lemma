---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : R^2 \to R^2$ is defined by

$$T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 - 2x_2 \\ -x_2 \end{bmatrix}$$

and $B = \{u_1, u_2\}$ and $B' = \{v_1, v_2\}$, where

$$u_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad u_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad v_1 = \begin{bmatrix} 4 \\ 1 \end{bmatrix}, \quad v_2 = \begin{bmatrix} 7 \\ 2 \end{bmatrix}.$$

## Hint

Compute $[T]_B$ from the images of the basis vectors, then use $[T]_{B'} = P^{-1}[T]_B P$ with $P = P_{B' \to B}$ whose columns are the $B$-coordinates of $v_1, v_2$.

## Solution

$B$ is the standard basis, so the columns of $[T]_B$ are $T(e_1) = (1, 0)$ and $T(e_2) = (-2, -1)$:

$$[T]_B = \begin{bmatrix} 1 & -2 \\ 0 & -1 \end{bmatrix}.$$

The transition matrix is $P = P_{B' \to B} = \begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix}$ with $\det(P) = 1$, so $P^{-1} = \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix}$. Hence

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix} \begin{bmatrix} 1 & -2 \\ 0 & -1 \end{bmatrix} \begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 3 \\ -1 & -2 \end{bmatrix} \begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 11 & 20 \\ -6 & -11 \end{bmatrix}.$$
