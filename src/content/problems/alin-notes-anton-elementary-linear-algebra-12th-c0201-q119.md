---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 119
question_label: "15"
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

With the addition and scalar multiplication operations defined in Example 7, show that $V = \mathbb{R}^2$ satisfies Axioms 1-9.

## Hint

Example 7 uses the standard addition but $k\mathbf{u} = (ku_1, 0)$. Check each axiom against those definitions.

## Solution

Let $\mathbf{u} = (u_1, u_2)$, $\mathbf{v} = (v_1, v_2)$, $\mathbf{w} = (w_1, w_2)$.

Axioms 1-5 hold because addition is the standard addition on $\mathbb{R}^2$: sums stay in $\mathbb{R}^2$, addition is commutative and associative, the zero vector is $(0, 0)$, and the negative of $\mathbf{u}$ is $(-u_1, -u_2)$.

Axiom 6: $k\mathbf{u} = (ku_1, 0) \in \mathbb{R}^2$.

Axiom 7: $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1), 0) = (ku_1, 0) + (kv_1, 0) = k\mathbf{u} + k\mathbf{v}$.

Axiom 8: $(k + m)\mathbf{u} = ((k + m)u_1, 0) = (ku_1, 0) + (mu_1, 0) = k\mathbf{u} + m\mathbf{u}$.

Axiom 9: $k(m\mathbf{u}) = k(mu_1, 0) = (kmu_1, 0) = (km)\mathbf{u}$.

Axiom 10 fails for vectors with $u_2 \neq 0$, since $1\mathbf{u} = (u_1, 0) \neq \mathbf{u}$.
