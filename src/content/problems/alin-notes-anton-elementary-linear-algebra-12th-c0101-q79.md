---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–22, determine whether the matrix operator is invertible. If so, describe in words the effect of its inverse.

(a) Reflection about the line $y = x$.
(b) Orthogonal projection onto the $y$-axis.
(c) Reflection about the origin.

## Hint

A matrix operator is invertible exactly when its standard matrix is invertible.

## Solution

(a) Invertible. The standard matrix $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ is its own inverse, so the inverse is again the reflection about the line $y = x$.

(b) Not invertible. The standard matrix $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ has determinant zero, so distinct vectors with the same $y$-component share an image.

(c) Invertible. Reflection about the origin is multiplication by $-I$, whose inverse is $-I$ itself, so the inverse is again the reflection about the origin.
