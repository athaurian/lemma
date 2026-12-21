---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{x}_0$ be a nonzero column vector in $R^2$, and suppose that $T : R^2 \to R^2$ is the transformation defined by the formula $T(\mathbf{x}) = \mathbf{x}_0 + R_\theta\mathbf{x}$, where $R_\theta$ is the standard matrix of the rotation of $R^2$ about the origin through the angle $\theta$. Give a geometric description of this transformation. Is it a matrix transformation? Explain.

## Hint

Compute $T(\mathbf{0})$, then think of the map as a rotation followed by a translation.

## Solution

Geometrically, $T$ first rotates $\mathbf{x}$ about the origin through $\theta$ and then translates the result by $\mathbf{x}_0$. It is a rotation followed by a shift, not a pure rotation about the origin.

$T$ is not a matrix transformation when $\mathbf{x}_0 \neq \mathbf{0}$: $T(\mathbf{0}) = \mathbf{x}_0 \neq \mathbf{0}$, while every matrix transformation sends $\mathbf{0}$ to $\mathbf{0}$. Equivalently, $T$ is not linear because of the constant term $\mathbf{x}_0$. Only when $\mathbf{x}_0 = \mathbf{0}$ does $T$ coincide with the rotation $R_\theta$, whose standard matrix is $R_\theta$ itself.
