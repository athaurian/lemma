---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.4 (Matrices for General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 202
question_label: "8.4 Exercise 20"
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
has_diagram: true
has_illegible: false
---

## Problem

Let $V$ be a four-dimensional vector space with basis $B$, let $W$ be a seven-dimensional vector space with basis $B'$, and let $T : V \to W$ be a linear transformation. Identify the four vector spaces that contain the vectors at the corners of the accompanying diagram.

![Commutative diagram with the direct map T from x to T(x) on top and multiplication by the matrix of T from the coordinates of x to the coordinates of T(x) at the bottom](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0451-q202-fig1.svg)

## Hint

The diagram shows the direct map $T : V \to W$ on top and the matrix multiplication by $[T]_{B',B}$ at the bottom, connected by coordinate maps.

## Solution

The four corner spaces are:

- $V$ (top left, dimension $4$)
- $W$ (top right, dimension $7$)
- $\mathbb{R}^{4}$ (bottom left, coordinates of vectors of $V$ relative to $B$)
- $\mathbb{R}^{7}$ (bottom right, coordinates of vectors of $W$ relative to $B'$)

The bottom arrow is multiplication by the $7 \times 4$ matrix $[T]_{B',B}$.
