---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 16
question_label: "16"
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

Verify Axioms 1, 2, 3, 6, 8, 9, and 10 for the vector space given in Example 8.

## Hint

Example 8 has the positive reals as vectors, with $\mathbf{u} + \mathbf{v} = uv$ and $k\mathbf{u} = u^k$. Translate each axiom into a law of exponents.

## Solution

In Example 8 the vectors are positive real numbers, with $\mathbf{u} + \mathbf{v} = uv$ and $k\mathbf{u} = u^k$ for $u, v > 0$.

- Axiom 1: $uv > 0$, so the sum is again a vector.
- Axiom 2: $uv = vu$.
- Axiom 3: $(uv)w = u(vw)$.
- Axiom 6: $u^k > 0$ for every real $k$.
- Axiom 8: $(k + m)\mathbf{u} = u^{k+m} = u^k u^m = k\mathbf{u} + m\mathbf{u}$.
- Axiom 9: $k(m\mathbf{u}) = (u^m)^k = u^{mk} = (km)\mathbf{u}$.
- Axiom 10: $1\mathbf{u} = u^1 = u$.

For completeness, the zero vector is $1$ (Axiom 4), the negative of $u$ is $1/u$ (Axiom 5), and Axiom 7 reads $(uv)^k = u^k v^k$.
