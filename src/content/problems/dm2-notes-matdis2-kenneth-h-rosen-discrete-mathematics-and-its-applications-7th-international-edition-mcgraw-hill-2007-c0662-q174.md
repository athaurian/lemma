---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q174"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 65
question_label: "10.3 Exercise 65"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $G$ and $H$ are isomorphic directed graphs, then the converses of $G$ and $H$ (defined in the preamble of Exercise 67 of Section 10.2) are also isomorphic.

## Hint

The converse reverses every arc. Apply the same bijection.

## Solution

The converse $G^{c}$ of a directed graph has the same vertices, with an arc $(u,v)$ exactly when $(v,u)$ is an arc of $G$. Let $f: V(G) \to V(H)$ be an isomorphism. For all vertices $u,v$,

$$(u,v) \in E(G^{c}) \iff (v,u) \in E(G) \iff (f(v),f(u)) \in E(H) \iff (f(u),f(v)) \in E(H^{c}).$$

So $f$ is an isomorphism from $G^{c}$ to $H^{c}$.
