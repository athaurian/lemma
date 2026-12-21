---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 133
question_label: "6.2 Exercise 38"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be an inner product space. Show that if $w$ is orthogonal to both $u_1$ and $u_2$, then it is orthogonal to $k_1u_1+k_2u_2$ for all scalars $k_1$ and $k_2$. Interpret this result geometrically in the case where $V$ is $R^3$ with the Euclidean inner product.

## Hint

Use linearity in the second argument: $\langle w,k_1u_1+k_2u_2\rangle = k_1\langle w,u_1\rangle+k_2\langle w,u_2\rangle$.

## Solution

$$\langle w,k_1u_1+k_2u_2\rangle = k_1\langle w,u_1\rangle+k_2\langle w,u_2\rangle = k_1\cdot 0+k_2\cdot 0 = 0.$$

Geometrically in $R^3$: if $w$ is perpendicular to each of $u_1$ and $u_2$, then it is perpendicular to the whole plane spanned by them, so it points along the normal direction of that plane.
