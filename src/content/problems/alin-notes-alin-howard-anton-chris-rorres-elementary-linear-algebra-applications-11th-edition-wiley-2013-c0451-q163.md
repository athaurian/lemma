---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 24
question_label: "24"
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

24. Use the result in Exercise 22 to prove that any two real finite-dimensional vector spaces with the same dimension are isomorphic to one another.

## Hint

Both spaces are isomorphic to $\mathbb{R}^n$ by a coordinate map. Use transitivity, or Exercise 22 to invert one of the maps.

## Solution

Let $V$ and $W$ be real vector spaces with $\dim V = \dim W = n$. Choose bases $\{v_1, \ldots, v_n\}$ of $V$ and $\{w_1, \ldots, w_n\}$ of $W$. The coordinate maps
$$\phi_V : V \to \mathbb{R}^n, \quad \phi_V(c_1v_1 + \cdots + c_nv_n) = (c_1, \ldots, c_n),$$
and $\phi_W : W \to \mathbb{R}^n$, defined in the same way, are isomorphisms: they are linear and bijective because coordinates in a basis are unique and every tuple occurs.

By Exercise 22, $\phi_W^{-1} : \mathbb{R}^n \to W$ is also an isomorphism, since $\phi_W$ is one. Composing it with $\phi_V$,
$$\phi_W^{-1} \circ \phi_V : V \to W,$$
gives a map that is linear and bijective, as a composition of linear bijections. Hence $V$ and $W$ are isomorphic.
