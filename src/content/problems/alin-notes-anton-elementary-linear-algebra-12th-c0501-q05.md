---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : R^2 \to R^2$ be a linear operator, and let $B$ and $B'$ be bases for $R^2$ for which

$$[T]_{B'} = \begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix} \quad \text{and} \quad P_{B \to B'} = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}.$$

Find the matrix for $T$ relative to the basis $B$.

## Hint

Since $[T]_{B'} = P_{B \to B'}[T]_B P_{B' \to B}$, solve for $[T]_B$ by multiplying on the left and right by the appropriate inverse transition matrices.

## Solution

With $P = P_{B \to B'} = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$ we have $P^{-1} = \begin{bmatrix} 1 & -2 \\ -1 & 3 \end{bmatrix}$, and

$$[T]_B = P^{-1}[T]_{B'}P = \begin{bmatrix} 1 & -2 \\ -1 & 3 \end{bmatrix} \begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & -2 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} -2 & -2 \\ 6 & 5 \end{bmatrix}.$$
