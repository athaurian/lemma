---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 204
question_label: "8.4 Exercise 22"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove: If $T : V \to W$ is the zero transformation, then the matrix for $T$ with respect to any bases for $V$ and $W$ is a zero matrix.

## Hint

Each column is the coordinate vector of $T$ applied to a basis vector.

## Solution

Let $B$ be a basis for $V$ and $B'$ a basis for $W$. For every basis vector $\mathbf{v}_j$, $T(\mathbf{v}_j) = \mathbf{0}$, whose coordinate vector relative to $B'$ is the zero column. Hence every column of $[T]_{B',B}$ is zero, so $[T]_{B',B}$ is the zero matrix.
