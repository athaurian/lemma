---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

25. Prove that an inner product space isomorphism preserves angles and distances, that is, the angle between $u$ and $v$ in $V$ is equal to the angle between $T(u)$ and $T(v)$ in $W$, and $\|u - v\|_V = \|T(u) - T(v)\|_W$.

## Hint

An inner product space isomorphism satisfies $\langle T(u), T(v) \rangle_W = \langle u, v \rangle_V$. Angles and norms are defined from the inner product.

## Solution

Let $T : V \to W$ be an inner product space isomorphism, so
$$\langle T(u), T(v) \rangle_W = \langle u, v \rangle_V$$
for all $u, v \in V$. In particular, taking $u = v$,
$$\|T(u)\|_W^2 = \langle T(u), T(u) \rangle_W = \langle u, u \rangle_V = \|u\|_V^2,$$
so $T$ preserves norms.

Angles. If $u, v \ne 0$, then $T(u), T(v) \ne 0$ since $T$ is one-to-one, and
$$\cos\theta_{T(u),T(v)} = \frac{\langle T(u), T(v) \rangle_W}{\|T(u)\|_W\|T(v)\|_W} = \frac{\langle u, v \rangle_V}{\|u\|_V\|v\|_V} = \cos\theta_{u,v}.$$
Since angles between vectors lie in $[0, \pi]$, equal cosines mean equal angles.

Distances. By linearity and norm preservation,
$$\|T(u) - T(v)\|_W = \|T(u - v)\|_W = \|u - v\|_V.$$
This also shows orthogonality is preserved: $u \perp v$ exactly when $T(u) \perp T(v)$.
