---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 132
question_label: "28"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $\mathbf{u}$ is a vector in a vector space $V$ and $k$ a scalar such that $k\mathbf{u} = \mathbf{0}$, then either $k = 0$ or $\mathbf{u} = \mathbf{0}$.

## Hint

Assume $k \neq 0$ and multiply by $k^{-1}$, as suggested by the textbook.

## Solution

Suppose $k\mathbf{u} = \mathbf{0}$ and $k \neq 0$. Then
$$\mathbf{u} = 1\mathbf{u} = (k^{-1}k)\mathbf{u} = k^{-1}(k\mathbf{u}) = k^{-1}\mathbf{0} = \mathbf{0},$$
where the last equality is Theorem 4.1.1(b). Hence if $k \neq 0$ then $\mathbf{u} = \mathbf{0}$, and the claim follows.
