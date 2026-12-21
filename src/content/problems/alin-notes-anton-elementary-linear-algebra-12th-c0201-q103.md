---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 103
question_label: "24"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 215)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $\|\mathbf{u} + \mathbf{v}\| = \|\mathbf{u}\| + \|\mathbf{v}\|$ if and only if one of the vectors is a scalar multiple of the other.

## Hint

Square both sides and use $\|\mathbf{x}\|^2 = \mathbf{x} \cdot \mathbf{x}$ together with the Cauchy-Schwarz inequality, or use $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2\mathbf{u}\cdot\mathbf{v} + \|\mathbf{v}\|^2$.

## Solution

If $\mathbf{v} = k\mathbf{u}$ (or $\mathbf{u} = k\mathbf{v}$), say $k \ge 0$, then $\|\mathbf{u} + \mathbf{v}\| = \|(1 + k)\mathbf{u}\| = (1 + k)\|\mathbf{u}\| = \|\mathbf{u}\| + \|\mathbf{v}\|$. If $k < 0$, one of $\mathbf{u}$, $\mathbf{v}$ is the zero vector or $\mathbf{u}$ and $\mathbf{v}$ point in opposite directions, and the equality fails unless one vector is zero (in which case the equality holds trivially).

Conversely, suppose $\|\mathbf{u} + \mathbf{v}\| = \|\mathbf{u}\| + \|\mathbf{v}\|$. Squaring:
$$\|\mathbf{u}\|^2 + 2\mathbf{u}\cdot\mathbf{v} + \|\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2\|\mathbf{u}\|\|\mathbf{v}\| + \|\mathbf{v}\|^2,$$
so $\mathbf{u}\cdot\mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|$. By the equality case of the Cauchy-Schwarz inequality, $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent, that is, one is a scalar multiple of the other.
