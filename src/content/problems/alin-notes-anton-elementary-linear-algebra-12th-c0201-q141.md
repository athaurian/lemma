---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 141
question_label: "3"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 232)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $M_{nn}$.

(a) The set of all diagonal $n \times n$ matrices.

(b) The set of all $n \times n$ matrices $A$ such that $\det(A) = 0$.

(c) The set of all $n \times n$ matrices $A$ such that $\operatorname{tr}(A) = 0$.

(d) The set of all symmetric $n \times n$ matrices.

## Hint

For the failing sets, look for two matrices in the set whose sum is not.

## Solution

(a) Subspace: the zero matrix is diagonal, and sums and scalar multiples of diagonal matrices are diagonal.

(b) Not a subspace: $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ both have determinant $0$, but their sum $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ has determinant $1$.

(c) Subspace: $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ and $\operatorname{tr}(kA) = k\operatorname{tr}(A)$, and the zero matrix has trace $0$.

(d) Subspace: $(A + B)^T = A^T + B^T = A + B$ and $(kA)^T = kA^T = kA$ for symmetric $A, B$, and the zero matrix is symmetric.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a), (c), (d)
