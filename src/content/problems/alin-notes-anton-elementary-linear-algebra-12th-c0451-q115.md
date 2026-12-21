---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 115
question_label: "8.2 Exercise 11"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\mathbf{a}$ be a fixed vector in $\mathbb{R}^{3}$. Does the formula $T(\mathbf{v}) = \mathbf{a} \times \mathbf{v}$ define a one-to-one linear operator on $\mathbb{R}^{3}$? Explain your reasoning.

## Hint

What is $T(\mathbf{a})$?

## Solution

No. The map is linear, but $T(\mathbf{a}) = \mathbf{a} \times \mathbf{a} = \mathbf{0}$, so $\mathbf{a}$ (with $\mathbf{a} \neq \mathbf{0}$) is a nonzero vector in the kernel. If $\mathbf{a} = \mathbf{0}$ then $T$ is the zero map, whose kernel is all of $\mathbb{R}^{3}$. So $T$ is never one-to-one. It is not onto either (the range is contained in the plane perpendicular to $\mathbf{a}$).
