---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 161
question_label: "23"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

If $T_A$ is multiplication by a matrix $A$ with three columns, then the kernel of $T_A$ is one of four possible geometric objects. What are they? Explain how you reached your conclusion.

## Hint

The kernel is a subspace of $\mathbb{R}^3$, and its dimension is $3 - \operatorname{rank}(A)$.

## Solution

The kernel is a subspace of $\mathbb{R}^3$ of dimension $3 - \operatorname{rank}(A)$, where $\operatorname{rank}(A) \in \{0, 1, 2, 3\}$. The four possibilities are:

- the origin $\{\mathbf{0}\}$ (nullity $0$, full rank $3$),
- a line through the origin (nullity $1$),
- a plane through the origin (nullity $2$),
- all of $\mathbb{R}^3$ (nullity $3$, when $A$ is the zero matrix).

The conclusion follows from the rank-nullity theorem: the kernel is a subspace of dimension $3 - \operatorname{rank}(A)$, and the only subspaces of $\mathbb{R}^3$ of dimensions $0, 1, 2, 3$ are those listed.
