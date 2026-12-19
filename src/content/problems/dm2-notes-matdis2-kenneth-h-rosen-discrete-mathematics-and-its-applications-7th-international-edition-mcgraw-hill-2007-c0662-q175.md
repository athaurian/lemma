---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q175"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 66
question_label: "10.3 Exercise 66"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the property that a graph is bipartite is an isomorphic invariant.

## Hint

Carry a bipartition across an isomorphism.

## Solution

Let $G$ be bipartite with bipartition $V_1 \cup V_2$, and let $f: V(G) \to V(H)$ be an isomorphism. Put $W_1 = f(V_1)$ and $W_2 = f(V_2)$. These are disjoint and cover $V(H)$. Every edge $\{x,y\}$ of $H$ is the image of an edge $\{f^{-1}(x), f^{-1}(y)\}$ of $G$, whose endpoints lie in different parts $V_1, V_2$, so $x$ and $y$ lie in different sets $W_1, W_2$. Hence $W_1 \cup W_2$ is a bipartition of $H$ and $H$ is bipartite.
