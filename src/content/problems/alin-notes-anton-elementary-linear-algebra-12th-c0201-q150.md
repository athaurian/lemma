---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 150
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Subspace Test to determine which of the sets are subspaces of $M_{22}$.

(a) All $2 \times 2$ matrices $A$ such that
$$A \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

(b) All $2 \times 2$ matrices $A$ such that
$$A \begin{bmatrix} 0 & 2 \\ -2 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -2 & 1 \end{bmatrix} A.$$

(c) All $2 \times 2$ matrices $A$ for which $\det(A) = 0$.

## Hint

For (a) and (b) the condition is linear in $A$. For (c) test sums.

## Solution

(a) Subspace: it is the nullspace of the linear map $A \mapsto A\begin{bmatrix} 1 \\ -1 \end{bmatrix}$, so it contains $O$, and is closed under sums and scalar multiples.

(b) Subspace: the set of matrices commuting with a fixed matrix $B$ is closed under addition and scalar multiplication and contains $O$ (as in Exercise 4(c)).

(c) Not a subspace: $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ have determinant $0$, but their sum is $I$ with determinant $1$.

## Rubric Notes

No official answer is printed for even-numbered exercises.
