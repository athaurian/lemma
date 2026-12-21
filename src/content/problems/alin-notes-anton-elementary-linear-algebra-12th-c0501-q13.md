---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : P_1 \to P_1$ is defined by

$$T(a_0 + a_1x) = -a_0 + (a_0 + a_1)x$$

$B$ is the standard basis for $P_1$, and $B' = \{q_1, q_2\}$, where

$$q_1 = x + 1, \quad q_2 = x - 1.$$

## Hint

The coordinate vector of $a_0 + a_1x$ in the standard basis is $(a_0, a_1)$. Then $[T]_B$ acts on it, and $P_{B' \to B}$ has columns $[q_1]_B$ and $[q_2]_B$.

## Solution

$T(1) = -1 + x = -1 + 1x$ and $T(x) = 0 + 1x$, so

$$[T]_B = \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix}.$$

Since $q_1 = 1 + x$ and $q_2 = -1 + x$,

$$P = P_{B' \to B} = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \quad P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.$$

Hence

$$[T]_{B'} = P^{-1}[T]_B P = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix} \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix} \begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 1/2 & 1/2 \\ 3/2 & -1/2 \end{bmatrix}.$$
