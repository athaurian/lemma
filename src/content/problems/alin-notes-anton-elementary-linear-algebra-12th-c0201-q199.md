---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 199
question_label: "23"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $\{\mathbf{u}, \mathbf{v}\}$ spans the vector space $V$, then $\{\mathbf{u}, \mathbf{u} + \mathbf{v}\}$ spans $V$.

## Hint

Express $\mathbf{u}$ and $\mathbf{v}$ in terms of $\mathbf{u}$ and $\mathbf{u} + \mathbf{v}$.

## Solution

Since $\{\mathbf{u}, \mathbf{v}\}$ spans $V$, every vector in $V$ is a combination $a\mathbf{u} + b\mathbf{v}$. But
$$\mathbf{v} = (\mathbf{u} + \mathbf{v}) - \mathbf{u},$$
so
$$a\mathbf{u} + b\mathbf{v} = a\mathbf{u} + b((\mathbf{u} + \mathbf{v}) - \mathbf{u}) = (a - b)\mathbf{u} + b(\mathbf{u} + \mathbf{v}),$$
a linear combination of $\mathbf{u}$ and $\mathbf{u} + \mathbf{v}$. Hence $\{\mathbf{u}, \mathbf{u} + \mathbf{v}\}$ spans $V$.
