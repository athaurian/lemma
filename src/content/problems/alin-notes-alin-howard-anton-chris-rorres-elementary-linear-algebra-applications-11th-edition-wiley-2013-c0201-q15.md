---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

With the addition and scalar multiplication operations defined in Example 7, show that $V = \mathbb{R}^2$ satisfies Axioms 1-9.

## Hint

Example 7 keeps the usual addition but uses $k\mathbf{u} = (ku_1, 0)$. Check each axiom against those two formulas.

## Solution

In Example 7, $\mathbf{u} + \mathbf{v} = (u_1 + v_1, u_2 + v_2)$ and $k\mathbf{u} = (ku_1, 0)$.

- Axiom 1: $(u_1 + v_1, u_2 + v_2) \in \mathbb{R}^2$.
- Axiom 2: $u_1 + v_1 = v_1 + u_1$ and $u_2 + v_2 = v_2 + u_2$.
- Axiom 3: addition is the standard coordinatewise addition, which is associative.
- Axiom 4: the zero vector is $(0, 0)$, since $\mathbf{u} + (0, 0) = \mathbf{u}$.
- Axiom 5: the negative is $-\mathbf{u} = (-u_1, -u_2)$, since $\mathbf{u} + (-\mathbf{u}) = (0, 0)$.
- Axiom 6: $(ku_1, 0) \in \mathbb{R}^2$.
- Axiom 7: $k(\mathbf{u} + \mathbf{v}) = \big(k(u_1 + v_1), 0\big) = (ku_1, 0) + (kv_1, 0) = k\mathbf{u} + k\mathbf{v}$.
- Axiom 8: $(k + m)\mathbf{u} = \big((k + m)u_1, 0\big) = (ku_1, 0) + (mu_1, 0) = k\mathbf{u} + m\mathbf{u}$.
- Axiom 9: $k(m\mathbf{u}) = k(mu_1, 0) = (kmu_1, 0) = (km)\mathbf{u}$.

Axiom 10 does not hold, since $1\mathbf{u} = (u_1, 0) \neq \mathbf{u}$ when $u_2 \neq 0$.
