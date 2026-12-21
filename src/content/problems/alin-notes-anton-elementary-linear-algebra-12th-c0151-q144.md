---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 186 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

30. Under what conditions will the triangle inequality (Theorem 3.2.5a) be an equality? Explain your answer geometrically.

## Hint

The equality case is the same computation as Exercise 27.

## Solution

The triangle inequality $\|\mathbf{u} + \mathbf{v}\| \leq \|\mathbf{u}\| + \|\mathbf{v}\|$ is an equality exactly when $\mathbf{u}$ and $\mathbf{v}$ point in the same direction, that is, when one is a nonnegative scalar multiple of the other (including the case where one of them is $\mathbf{0}$). Squaring both sides shows this is equivalent to $\mathbf{u}\cdot\mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|$, which is the equality case of Cauchy-Schwarz.

Geometrically, $\|\mathbf{u}\|$, $\|\mathbf{v}\|$, and $\|\mathbf{u} + \mathbf{v}\|$ are the side lengths of a triangle (with $\mathbf{u}$ and $\mathbf{v}$ placed tip to tail). The sum of two sides equals the third only when the triangle degenerates, that is, when the two vectors lie on the same ray.
