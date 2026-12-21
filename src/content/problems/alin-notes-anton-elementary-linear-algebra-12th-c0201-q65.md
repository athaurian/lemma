---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 65
question_label: "35"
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

Prove: If $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$, and $\mathbf{d}$ lie in the same plane, then
$$(\mathbf{a} \times \mathbf{b}) \times (\mathbf{c} \times \mathbf{d}) = \mathbf{0}.$$

## Hint

Both $\mathbf{a} \times \mathbf{b}$ and $\mathbf{c} \times \mathbf{d}$ are perpendicular to the common plane.

## Solution

If $\mathbf{a}$ and $\mathbf{b}$ are parallel then $\mathbf{a} \times \mathbf{b} = \mathbf{0}$ and the identity holds. Otherwise $\mathbf{a} \times \mathbf{b}$ is a nonzero vector normal to the plane containing $\mathbf{a}$ and $\mathbf{b}$, hence normal to the common plane. The same argument applies to $\mathbf{c} \times \mathbf{d}$. Both vectors are therefore parallel (they are both normal to the same plane), so their cross product is $\mathbf{0}$.
