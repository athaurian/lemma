---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : R^2 \to R^2$ be a linear operator, and let $B$ and $B'$ be bases for $R^2$ for which

$$[T]_{B'} = \begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix} \quad \text{and} \quad P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}.$$

Find the matrix for $T$ relative to the basis $B$.

## Hint

Because $[T]_{B'} = P_{B' \to B}^{-1}[T]_B P_{B' \to B}$, invert the relation to get $[T]_B = P_{B' \to B}[T]_{B'}P_{B' \to B}^{-1}$.

## Solution

Let $P = P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}$. Then $P^{-1} = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix}$ and

$$[T]_B = P[T]_{B'}P^{-1} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix} \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix} = \begin{bmatrix} 7 & 13 \\ 4 & 1 \end{bmatrix} \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix} = \begin{bmatrix} 20/9 & -17/9 \\ 5/9 & 16/9 \end{bmatrix}.$$
