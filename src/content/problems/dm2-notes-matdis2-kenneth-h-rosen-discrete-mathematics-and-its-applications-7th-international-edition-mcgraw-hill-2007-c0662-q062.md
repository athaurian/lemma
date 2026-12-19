---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q062"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 26
question_label: "10.2 Exercise 26"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

For which values of $n$ are these graphs bipartite?

a) $K_n$
b) $C_n$
c) $W_n$
d) $Q_n$

## Hint

A graph is bipartite iff it has no odd cycle. Recall that $K_3$ is a triangle and that $W_n$ contains a triangle.

## Solution

a) $K_n$ is bipartite exactly for $n \le 2$: $K_1$ and $K_2$ are, and for $n \ge 3$ the vertices form a triangle.
b) $C_n$ is bipartite exactly when $n$ is even (an odd cycle is not bipartite, an even cycle 2-colors alternately).
c) $W_n$ is never bipartite for $n \ge 3$: the hub together with two consecutive cycle vertices forms a triangle.
d) $Q_n$ is bipartite for every $n$: color a bit string by the parity of its number of 1s, and every edge flips exactly one bit, hence changes the parity.
