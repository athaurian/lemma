---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q38"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 59
question_label: "59"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P_1$ and $P_2$ be two simple paths between the vertices $u$ and $v$ in the simple graph $G$ that do not contain the same set of edges. Show that there is a simple circuit in $G$.

## Hint

Consider the edges that belong to exactly one of the two paths: every vertex is incident with an even number of them, so this subgraph splits into cycles.

## Solution

Let $H$ be the subgraph whose edges are the edges belonging to exactly one of $P_1$ and $P_2$ (the symmetric difference of their edge sets). Since the two paths have different edge sets, $H$ has at least one edge.

In $H$ every vertex has even degree: a vertex $x \notin \{u, v\}$ is incident in $H$ with the edges of exactly one path (the path passing through $x$ contributes two edges at $x$, and edges shared by both paths cancel), and $u$ and $v$ are each endpoints of both paths, so they also have even degree in $H$.

A nonempty finite graph with every degree even contains a cycle: start at any vertex with an edge and walk without repeating edges. The walk can never get stuck at the starting vertex's interior because every entered vertex has another unused edge, so it must return to a visited vertex, giving a closed walk with no repeated edges, which contains a simple circuit. Hence $G$ contains a simple circuit. $\blacksquare$
