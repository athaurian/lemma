---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q86.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B = \{u_1, u_2, u_3\}$ be a basis for a vector space $V$, and let $T : V \to V$ be a linear operator for which

$$[T]_B = \begin{bmatrix} -3 & 4 & 7 \\ 1 & 0 & -2 \\ 0 & 1 & 0 \end{bmatrix}.$$

Find $[T]_{B'}$, where $B' = \{v_1, v_2, v_3\}$ is the basis for $V$ defined by

$$v_1 = u_1, \quad v_2 = u_1 + u_2, \quad v_3 = u_1 + u_2 + u_3.$$

## Hint

The transition matrix $P_{B' \to B}$ has columns $[v_1]_B, [v_2]_B, [v_3]_B$, which form a unit upper triangular matrix. Use $[T]_{B'} = P^{-1}[T]_B P$.

## Solution

$$P = P_{B' \to B} = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}, \quad P^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$

Then

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} -3 & 4 & 7 \\ 1 & 0 & -2 \\ 0 & 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} -4 & 0 & 9 \\ 1 & 0 & -2 \\ 0 & 1 & 1 \end{bmatrix}.$$
