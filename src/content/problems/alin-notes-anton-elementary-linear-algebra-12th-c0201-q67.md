---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 67
question_label: "37"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are vectors in $\mathbb{R}^3$, no two of which are collinear, then $\mathbf{u} \times (\mathbf{v} \times \mathbf{w})$ lies in the plane determined by $\mathbf{v}$ and $\mathbf{w}$.

## Hint

Use the vector triple product identity $\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = (\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{w}$.

## Solution

By Theorem 3.5.1(d),
$$\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = (\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{w}.$$
This is a linear combination of $\mathbf{v}$ and $\mathbf{w}$. Since $\mathbf{v}$ and $\mathbf{w}$ are not collinear, the plane determined by them is exactly the set of all such linear combinations, so the vector lies in that plane.
