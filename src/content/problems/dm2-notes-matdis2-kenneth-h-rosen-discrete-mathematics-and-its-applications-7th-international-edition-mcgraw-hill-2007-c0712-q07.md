---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 28
question_label: "28"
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

Show that every connected graph with $n$ vertices has at least $n-1$ edges.

## Hint

Induct on $n$: a connected graph has a vertex whose removal keeps the rest connected, or build a spanning tree edge by edge.

## Solution

Proof by induction on $n$. For $n = 1$ the graph has $0 \ge 0$ edges.

For $n \ge 2$, let $G$ be connected with $n$ vertices. Since $G$ is connected, every vertex has degree at least $1$, so $G$ contains an edge $e = \{u, v\}$. If $G - e$ is still connected, delete $e$ and apply induction to $G - e$ (same $n$ vertices, fewer edges), whose edge count is at least $n - 1$.

If $G - e$ is disconnected, then $e$ is a cut edge, so $G - e$ has exactly two connected components, with $n_1$ and $n_2$ vertices, $n_1 + n_2 = n$. Each component is a connected graph, so by induction it has at least $n_i - 1$ edges. Adding back $e$,
$$|E(G)| \ge (n_1 - 1) + (n_2 - 1) + 1 = n - 1.$$

Alternatively, a connected graph has a spanning tree (breadth-first search reaches every vertex and its discovery edges form a tree), and every tree on $n$ vertices has exactly $n - 1$ edges, so $G$ has at least $n - 1$ edges. $\blacksquare$
