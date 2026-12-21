---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

$T : P_1 \to P_1$ is defined by $T(a_0 + a_1x) = a_0 + a_1(x + 1)$, and $B = \{p_1, p_2\}$ and $B' = \{q_1, q_2\}$, where

$$p_1 = 6 + 3x, \quad p_2 = 10 + 2x, \quad q_1 = 2, \quad q_2 = 3 + 2x.$$

## Hint

Note that $T(a_0 + a_1x) = (a_0 + a_1) + a_1x$. Compute $[T]_B$ by expressing $T(p_1)$ and $T(p_2)$ in the basis $B$, then conjugate by $P = P_{B' \to B}$.

## Solution

$T(p_1) = T(6 + 3x) = 9 + 3x$ and $T(p_2) = T(10 + 2x) = 12 + 2x$. Solving in the basis $B$:

$$9 + 3x = \frac{2}{3}p_1 + \frac{1}{2}p_2, \quad 12 + 2x = -\frac{2}{9}p_1 + \frac{4}{3}p_2,$$

so

$$[T]_B = \begin{bmatrix} 2/3 & -2/9 \\ 1/2 & 4/3 \end{bmatrix}.$$

For the transition matrix, $q_1 = 2 = -\frac{2}{9}p_1 + \frac{1}{3}p_2$ and $q_2 = 3 + 2x = \frac{7}{9}p_1 - \frac{1}{6}p_2$, hence

$$P = P_{B' \to B} = \begin{bmatrix} -2/9 & 7/9 \\ 1/3 & -1/6 \end{bmatrix}, \quad P^{-1} = \begin{bmatrix} 3/4 & 7/2 \\ 3/2 & 1 \end{bmatrix}.$$

Therefore

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 3/4 & 7/2 \\ 3/2 & 1 \end{bmatrix} \begin{bmatrix} 2/3 & -2/9 \\ 1/2 & 4/3 \end{bmatrix} \begin{bmatrix} -2/9 & 7/9 \\ 1/3 & -1/6 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$
