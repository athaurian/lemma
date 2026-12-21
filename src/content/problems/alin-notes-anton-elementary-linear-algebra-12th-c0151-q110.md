---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 172 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

30. What is the sum of all radial vectors of a regular $n$-sided polygon? (See Figure Ex-29.)

## Hint

The sum is unchanged when the whole configuration is rotated by one vertex.

## Solution

Let $\mathbf{S}$ be the sum of the $n$ radial vectors, each of length $r$ and spaced by angle $2\pi/n$. Rotating the polygon by $2\pi/n$ about its center permutes the radial vectors among themselves, so $\mathbf{S}$ is unchanged by that rotation: $R\mathbf{S} = \mathbf{S}$.

But $R$ is a rotation through an angle that is not a multiple of $2\pi$ (for $n \geq 2$), and the only vector fixed by such a rotation is $\mathbf{0}$: if $\mathbf{S} \neq \mathbf{0}$, its direction would have to be unchanged while it rotates by $2\pi/n$, which is impossible. Therefore $\mathbf{S} = \mathbf{0}$ for every regular $n$-gon.

Equivalently, the radial vectors are the vertices of a regular $n$-gon of equal lengths, and their centroid is the center, so the sum of the vectors from the center to the vertices is zero.
