---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 56
question_label: "26"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = 3$. Find

(a) $\mathbf{v} \cdot (\mathbf{u} \times \mathbf{w})$

(b) $(\mathbf{u} \times \mathbf{w}) \cdot \mathbf{v}$

(c) $\mathbf{v} \cdot (\mathbf{w} \times \mathbf{w})$

## Hint

Swapping two vectors in a scalar triple product changes its sign, a dot product of a vector with a cross product containing it is zero, and the dot product is commutative.

## Solution

(a) $\mathbf{v} \cdot (\mathbf{u} \times \mathbf{w}) = -\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = -3$, since $\mathbf{v} \cdot (\mathbf{u} \times \mathbf{w})$ is the triple product with $\mathbf{u}$ and $\mathbf{v}$ swapped.

(b) $(\mathbf{u} \times \mathbf{w}) \cdot \mathbf{v} = \mathbf{v} \cdot (\mathbf{u} \times \mathbf{w}) = -3$ by commutativity of the dot product.

(c) $\mathbf{v} \cdot (\mathbf{w} \times \mathbf{w}) = \mathbf{v} \cdot \mathbf{0} = 0$.
