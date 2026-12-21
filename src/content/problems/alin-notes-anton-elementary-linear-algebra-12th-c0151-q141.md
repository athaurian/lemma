---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

27. What can you say about two nonzero vectors, $\mathbf{u}$ and $\mathbf{v}$, that satisfy the equation $\|\mathbf{u} + \mathbf{v}\| = \|\mathbf{u}\| + \|\mathbf{v}\|$?

## Hint

Square both sides and compare with $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2\mathbf{u}\cdot\mathbf{v} + \|\mathbf{v}\|^2$.

## Solution

Squaring both sides,

$$\|\mathbf{u}\|^2 + 2\mathbf{u}\cdot\mathbf{v} + \|\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2\|\mathbf{u}\|\|\mathbf{v}\| + \|\mathbf{v}\|^2,$$

so $\mathbf{u}\cdot\mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|$. By the Cauchy-Schwarz inequality this is equality in $\mathbf{u}\cdot\mathbf{v} \leq \|\mathbf{u}\|\|\mathbf{v}\|$, which happens exactly when one vector is a nonnegative scalar multiple of the other. Since both are nonzero, $\mathbf{u} = c\mathbf{v}$ with $c > 0$: the vectors point in the same direction. Geometrically, the triangle inequality is an equality exactly when the triangle is degenerate and the two vectors lie on the same ray.
