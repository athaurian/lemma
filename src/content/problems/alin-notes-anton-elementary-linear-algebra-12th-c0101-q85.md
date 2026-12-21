---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A$ and $T_B$ be matrix operators on $R^n$. Prove that $T_A \circ T_B$ is invertible if and only if both $T_A$ and $T_B$ are invertible.

## Hint

$T_A \circ T_B = T_{AB}$ and a square matrix is invertible exactly when its determinant is nonzero, with $\det(AB) = \det A\det B$.

## Solution

$T_A \circ T_B = T_{AB}$ and the operator $T_{AB}$ is invertible exactly when the square matrix $AB$ is invertible.

If $A$ and $B$ are invertible, then $AB$ is invertible with $(AB)^{-1} = B^{-1}A^{-1}$, so $T_A \circ T_B$ is invertible (with inverse $T_B^{-1} \circ T_A^{-1}$).

Conversely, if $AB$ is invertible and $A, B$ are $n \times n$, then $\det(AB) = \det A \det B \neq 0$, so $\det A \neq 0$ and $\det B \neq 0$. Hence both $A$ and $B$ are invertible, and so are $T_A$ and $T_B$.
