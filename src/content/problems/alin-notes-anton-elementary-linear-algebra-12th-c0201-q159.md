---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 159
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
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

(Calculus required) Show that the set of continuous functions $f = f(x)$ on $[a, b]$ such that
$$\int_a^b f(x)\, dx = 0$$
is a subspace of $C[a, b]$.

## Hint

Use linearity of the definite integral.

## Solution

The set $W$ contains $0$ (the zero function). If $f, g \in W$ and $k$ is a scalar, then by linearity of the integral
$$\int_a^b (f + g) = \int_a^b f + \int_a^b g = 0, \qquad \int_a^b kf = k\int_a^b f = 0,$$
so $f + g \in W$ and $kf \in W$. Hence $W$ is a subspace of $C[a, b]$.
