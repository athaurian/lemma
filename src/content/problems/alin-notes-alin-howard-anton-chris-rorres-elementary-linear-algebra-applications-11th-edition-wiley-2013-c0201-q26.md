---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 191)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the given set with the stated operations is a vector space.

26. The set $\mathbb{R}^\infty$ of all infinite sequences of real numbers with the operations of addition and scalar multiplication given in Example 3.

## Hint

Work component by component: each axiom for sequences reduces to the same axiom for real numbers.

## Solution

Let $\mathbf{u} = (u_1, u_2, \ldots)$, $\mathbf{v} = (v_1, v_2, \ldots)$, and $\mathbf{w} = (w_1, w_2, \ldots)$ be infinite sequences, with componentwise addition and scalar multiplication as in Example 3.

- Axioms 1 and 6: $u_i + v_i$ and $ku_i$ are real numbers for every $i$, so the sum and scalar multiple are again infinite sequences.
- Axioms 2 and 3: $u_i + v_i = v_i + u_i$ and $(u_i + v_i) + w_i = u_i + (v_i + w_i)$ for every $i$.
- Axiom 4: the zero vector is $(0, 0, \ldots)$.
- Axiom 5: the negative is $-\mathbf{u} = (-u_1, -u_2, \ldots)$.
- Axioms 7-9: $k(u_i + v_i) = ku_i + kv_i$, $(k + m)u_i = ku_i + mu_i$, and $k(mu_i) = (km)u_i$ for every $i$.
- Axiom 10: $1u_i = u_i$ for every $i$.

Each axiom holds componentwise, so $\mathbb{R}^\infty$ is a vector space.
