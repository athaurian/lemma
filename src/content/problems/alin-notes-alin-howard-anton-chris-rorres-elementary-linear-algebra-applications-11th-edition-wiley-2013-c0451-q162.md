---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

23. Prove that if $U$, $V$, and $W$ are vector spaces such that $U$ is isomorphic to $V$ and $V$ is isomorphic to $W$, then $U$ is isomorphic to $W$.

## Hint

Compose the two isomorphisms. The composition of bijections is a bijection, and the composition of linear maps is linear.

## Solution

Let $T : U \to V$ and $S : V \to W$ be isomorphisms, and consider the composition $S \circ T : U \to W$.

It is linear, since for $u_1, u_2 \in U$ and a scalar $c$,
$$(S \circ T)(u_1 + u_2) = S(T(u_1) + T(u_2)) = S(T(u_1)) + S(T(u_2)), \qquad (S \circ T)(cu) = c(S \circ T)(u).$$
It is bijective, since the composition of bijections is a bijection: its inverse is $T^{-1} \circ S^{-1}$, because
$$(T^{-1} \circ S^{-1}) \circ (S \circ T) = T^{-1} \circ T = \mathrm{id}_U, \qquad (S \circ T) \circ (T^{-1} \circ S^{-1}) = S \circ S^{-1} = \mathrm{id}_W.$$
Hence $S \circ T$ is an isomorphism from $U$ to $W$, so $U$ is isomorphic to $W$.
