---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q154"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 45
question_label: "10.3 Exercise 45"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Show that isomorphism of simple graphs is an equivalence relation.

## Hint

Check the three defining properties, using the identity, the inverse and the composition of bijections.

## Solution

A simple graph isomorphism is a bijection $f: V(G) \to V(H)$ such that $\{u,v\}$ is an edge of $G$ if and only if $\{f(u),f(v)\}$ is an edge of $H$.

- Reflexive: the identity map on $V(G)$ is an isomorphism $G \to G$.
- Symmetric: if $f: V(G) \to V(H)$ is an isomorphism, then so is $f^{-1}: V(H) \to V(G)$, because $\{u,v\} \in E(G)$ iff $\{f(u),f(v)\}\in E(H)$ gives $\{x,y\} \in E(H)$ iff $\{f^{-1}(x),f^{-1}(y)\}\in E(G)$.
- Transitive: if $f: G \to H$ and $g: H \to K$ are isomorphisms, then $g \circ f: V(G) \to V(K)$ is a bijection, and $\{u,v\} \in E(G)$ iff $\{f(u),f(v)\}\in E(H)$ iff $\{g(f(u)),g(f(v))\}\in E(K)$.

Hence isomorphism is an equivalence relation on the class of simple graphs.
