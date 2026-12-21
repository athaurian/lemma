---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : R^2 \to R^2$ be a linear operator, and let $B$ and $B'$ be bases for $R^2$ for which

$$[T]_B = \begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix} \quad \text{and} \quad P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}.$$

Find the matrix for $T$ relative to the basis $B'$.

## Hint

Here the given transition matrix is $P_{B' \to B}$, so $[T]_{B'} = P_{B' \to B}^{-1}[T]_B P_{B' \to B}$.

## Solution

Let $P = P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}$. Its determinant is $-9$, so

$$P^{-1} = -\frac{1}{9}\begin{bmatrix} -1 & -5 \\ -1 & 4 \end{bmatrix} = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix}.$$

Then

$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix} \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix} \begin{bmatrix} 14 & 13 \\ -3 & -6 \end{bmatrix} = \begin{bmatrix} -1/9 & -17/9 \\ 26/9 & 37/9 \end{bmatrix}.$$
