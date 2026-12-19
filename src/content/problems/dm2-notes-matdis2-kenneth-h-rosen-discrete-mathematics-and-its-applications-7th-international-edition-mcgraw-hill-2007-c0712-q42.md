---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q42"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 63
question_label: "63"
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

Show that a simple graph $G$ is bipartite if and only if it has no circuits with an odd number of edges.

## Hint

Two-colour a spanning forest by distance from a root. An edge joining equal colours closes an odd cycle. Conversely, a circuit in a bipartite graph alternates between the two parts.

## Solution

($\Rightarrow$) Suppose $G$ is bipartite with parts $X$ and $Y$. Every edge joins $X$ to $Y$, so along any circuit the vertices alternate between $X$ and $Y$. A closed walk returning to its starting part must have even length. Hence there is no odd circuit.

($\Leftarrow$) Suppose $G$ has no odd circuit. It suffices to treat a connected component. Fix a vertex $r$ and colour every vertex $x$ by the parity of the length of a shortest path from $r$ to $x$ (this is well defined: if two $r$-$x$ paths had different parity, their union would contain an odd closed walk, hence an odd circuit, by the argument in Exercise 59). If some edge joined two vertices $x, y$ of equal colour, then the shortest paths from $r$ to $x$ and to $y$, together with $\{x, y\}$, would form an odd closed walk and hence an odd circuit, a contradiction. So every edge joins vertices of different colours, and the parity classes form a bipartition of the component. Applying this to every component gives a bipartition of $G$. $\blacksquare$
