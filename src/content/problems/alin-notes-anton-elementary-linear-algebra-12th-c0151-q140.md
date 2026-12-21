---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 26
question_label: "26"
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

26. If $\|\mathbf{v}\| = 2$ and $\|\mathbf{w}\| = 3$, what are the largest and smallest values possible for $\|\mathbf{v} - \mathbf{w}\|$? Give a geometric explanation of your results.

## Hint

Use the triangle inequality and its reverse, or the parallelogram equation.

## Solution

By the triangle inequality, $\|\mathbf{v} - \mathbf{w}\| \leq \|\mathbf{v}\| + \|\mathbf{w}\| = 5$. The reverse triangle inequality gives $\|\mathbf{v} - \mathbf{w}\| \geq \big| \|\mathbf{v}\| - \|\mathbf{w}\| \big| = 1$.

Both bounds are attained. If $\mathbf{v}$ and $\mathbf{w}$ point in opposite directions, $\mathbf{v} - \mathbf{w}$ has length $2 + 3 = 5$. If they point in the same direction, $\mathbf{v} - \mathbf{w}$ has length $|2 - 3| = 1$.

Geometrically, $\mathbf{v} - \mathbf{w}$ is the third side of a triangle with sides of length $2$ and $3$ (or the diagonal of a parallelogram with those sides), and its length ranges over the interval $[1, 5]$ as the angle between $\mathbf{v}$ and $\mathbf{w}$ varies.
