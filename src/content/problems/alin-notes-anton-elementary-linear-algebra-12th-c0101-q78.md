---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 21
question_label: "21"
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

(a) Reflection about the $x$-axis in $R^2$.
(b) A $60^{\circ}$ rotation about the origin in $R^2$.
(c) Orthogonal projection onto the $x$-axis in $R^2$.

## Hint

A matrix operator is invertible exactly when its standard matrix is invertible.

## Solution

(a) Invertible. The standard matrix $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ is its own inverse, so the inverse operator is again the reflection about the $x$-axis.

(b) Invertible. Its inverse is the rotation about the origin through $-60^{\circ}$ (equivalently $300^{\circ}$).

(c) Not invertible. The standard matrix $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has determinant zero, and geometrically many vectors project to the same point, so the map is not one-to-one.
