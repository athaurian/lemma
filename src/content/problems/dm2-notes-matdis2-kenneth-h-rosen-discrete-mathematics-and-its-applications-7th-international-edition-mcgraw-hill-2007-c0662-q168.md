---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q168"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 59
question_label: "10.3 Exercise 59"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Extend the definition of isomorphism of simple graphs to undirected graphs containing loops and multiple edges.

## Hint

For multigraphs, a single bijection of vertex sets is not enough: multiplicities must be preserved.

## Solution

Let $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ be undirected graphs that may contain loops and multiple edges. An isomorphism from $G_1$ to $G_2$ is a bijection $f: V_1 \to V_2$ such that, for every pair $u, v$ of vertices of $V_1$ (possibly $u = v$), the number of edges of $G_1$ joining $u$ and $v$ equals the number of edges of $G_2$ joining $f(u)$ and $f(v)$. The case $u = v$ covers loops. $G_1$ and $G_2$ are isomorphic when such a bijection exists.
