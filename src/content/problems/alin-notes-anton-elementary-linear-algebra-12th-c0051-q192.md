---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

29. If $A$ is an invertible upper triangular or lower triangular matrix, what can you say about the diagonal entries of $A^{-1}$?

## Hint

Theorem 1.7.1 says that the inverse of an invertible triangular matrix is triangular of the same type, and that a triangular matrix is invertible exactly when its diagonal entries are nonzero.

## Solution

The diagonal entries of $A^{-1}$ are the reciprocals of the diagonal entries of $A$. If $A$ is upper (or lower) triangular with diagonal entries $d_1,\ldots,d_n$, then $A$ is invertible exactly when every $d_i\neq0$, and $A^{-1}$ is upper (or lower) triangular with diagonal entries $1/d_1,\ldots,1/d_n$.

Indeed, the diagonal entry $(i,i)$ of $AA^{-1}=I$ is $d_i\cdot(A^{-1})_{ii}=1$, so $(A^{-1})_{ii}=1/d_i$.
