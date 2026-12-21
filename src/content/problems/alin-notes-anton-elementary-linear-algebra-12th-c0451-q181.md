---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 181
question_label: "8.3 Exercise 26"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 491 / book p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove that an inner product space isomorphism maps orthonormal sets into orthonormal sets.

## Hint

Use that $\langle T(\mathbf{x}), T(\mathbf{y})\rangle = \langle \mathbf{x}, \mathbf{y}\rangle$.

## Solution

Let $\{\mathbf{v}_1, \ldots, \mathbf{v}_k\}$ be orthonormal in $V$ and let $T$ be an inner product space isomorphism. Then
$$\langle T(\mathbf{v}_i), T(\mathbf{v}_j)\rangle_W = \langle \mathbf{v}_i, \mathbf{v}_j\rangle_V = \begin{cases} 1, & i = j \\ 0, & i \neq j \end{cases}$$
so $\{T(\mathbf{v}_1), \ldots, T(\mathbf{v}_k)\}$ is orthonormal in $W$. (It is also linearly independent, being orthonormal.)
