---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : R^2 \to R^2$ is defined by

$$T\left(\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}\right) = \begin{bmatrix} x_1 + 7x_2 \\ 3x_1 - 4x_2 \end{bmatrix}$$

and $B = \{u_1, u_2\}$ and $B' = \{v_1, v_2\}$, where

$$u_1 = \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \quad u_2 = \begin{bmatrix} 4 \\ -1 \end{bmatrix}, \quad v_1 = \begin{bmatrix} 18 \\ 8 \end{bmatrix}, \quad v_2 = \begin{bmatrix} 10 \\ 5 \end{bmatrix}.$$

## Hint

Express $T(u_1)$ and $T(u_2)$ in the basis $B$ to build $[T]_B$, then conjugate by $P = P_{B' \to B}$.

## Solution

$T(u_1) = (2 + 14, 6 - 8) = (16, -2)$ and $T(u_2) = (4 - 7, 12 + 4) = (-3, 16)$. Solving $a u_1 + b u_2 = T(u_1)$ gives $(a, b) = (4/5, 18/5)$, and solving $a u_1 + b u_2 = T(u_2)$ gives $(a, b) = (61/10, -19/5)$. Hence

$$[T]_B = \begin{bmatrix} 4/5 & 61/10 \\ 18/5 & -19/5 \end{bmatrix}.$$

Next, $v_1 = 5u_1 + 2u_2$ and $v_2 = 3u_1 + u_2$, so $P = P_{B' \to B} = \begin{bmatrix} 5 & 3 \\ 2 & 1 \end{bmatrix}$ and $P^{-1} = \begin{bmatrix} -1 & 3 \\ 2 & -5 \end{bmatrix}$. Therefore

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} -1 & 3 \\ 2 & -5 \end{bmatrix} \begin{bmatrix} 4/5 & 61/10 \\ 18/5 & -19/5 \end{bmatrix} \begin{bmatrix} 5 & 3 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 15 & 25/2 \\ -98/5 & -18 \end{bmatrix}.$$
