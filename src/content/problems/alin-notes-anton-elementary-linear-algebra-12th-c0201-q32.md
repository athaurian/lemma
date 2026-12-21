---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 32
question_label: "2"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{u} = (3, 2, -1)$, $\mathbf{v} = (0, 2, -3)$, and $\mathbf{w} = (2, 6, 7)$. Compute the indicated vectors.

(a) $\mathbf{u} \times \mathbf{v}$

(b) $-(\mathbf{u} \times \mathbf{v})$

(c) $\mathbf{u} \times (\mathbf{v} + \mathbf{w})$

(d) $\mathbf{w} \cdot (\mathbf{w} \times \mathbf{v})$

(e) $\mathbf{w} \times \mathbf{w}$

(f) $(7\mathbf{v} - 3\mathbf{u}) \times (7\mathbf{v} - 3\mathbf{u})$

## Hint

Use the determinant formula for the cross product and the algebraic properties (anticommutativity, distributivity, and vanishing of self products).

## Solution

(a) $\mathbf{u} \times \mathbf{v} = (2 \cdot (-3) - (-1) \cdot 2,\ (-1) \cdot 0 - 3 \cdot (-3),\ 3 \cdot 2 - 2 \cdot 0) = (-4, 9, 6)$.

(b) $-(\mathbf{u} \times \mathbf{v}) = (4, -9, -6)$.

(c) $\mathbf{v} + \mathbf{w} = (2, 8, 4)$, so $\mathbf{u} \times (\mathbf{v} + \mathbf{w}) = (2 \cdot 4 - (-1) \cdot 8,\ (-1) \cdot 2 - 3 \cdot 4,\ 3 \cdot 8 - 2 \cdot 2) = (16, -14, 20)$.

(d) $\mathbf{w} \cdot (\mathbf{w} \times \mathbf{v}) = 0$ since $\mathbf{w} \times \mathbf{v}$ is orthogonal to $\mathbf{w}$.

(e) $\mathbf{w} \times \mathbf{w} = \mathbf{0}$.

(f) $(7\mathbf{v} - 3\mathbf{u}) \times (7\mathbf{v} - 3\mathbf{u}) = \mathbf{0}$.
