---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q100"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that a bipartite graph with an odd number of vertices does not have a Hamilton circuit.

## Hint

A circuit in a bipartite graph alternates between the two parts.

## Solution

Let $G$ be bipartite with parts $X$ and $Y$. Every edge joins $X$ to $Y$, so along any circuit the vertices alternate between $X$ and $Y$. A circuit that returns to its starting vertex therefore contains equally many vertices of $X$ and of $Y$.

A Hamilton circuit contains all vertices, so $|X| = |Y|$ and the total number of vertices $|X| + |Y| = 2|X|$ is even. Hence a bipartite graph with an odd number of vertices cannot have a Hamilton circuit. $\blacksquare$
