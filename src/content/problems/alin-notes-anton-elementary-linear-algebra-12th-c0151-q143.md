---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 29
question_label: "29"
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

29. State a procedure for finding a vector of a specified length $m$ that points in the same direction as a given vector $\mathbf{v}$.

## Hint

First normalize $\mathbf{v}$, then scale.

## Solution

If $m = 0$ or $\mathbf{v} = \mathbf{0}$, the answer is the zero vector. Otherwise:

1. Compute the norm $\|\mathbf{v}\|$.
2. Form the unit vector $\mathbf{u} = \frac{1}{\|\mathbf{v}\|}\mathbf{v}$, which has length $1$ and the same direction as $\mathbf{v}$.
3. Multiply by $m$: $\mathbf{w} = m\mathbf{u} = \frac{m}{\|\mathbf{v}\|}\mathbf{v}$.

Then $\|\mathbf{w}\| = m\|\mathbf{u}\| = m$, and $\mathbf{w}$ is a positive multiple of $\mathbf{v}$, so it has the same direction.
