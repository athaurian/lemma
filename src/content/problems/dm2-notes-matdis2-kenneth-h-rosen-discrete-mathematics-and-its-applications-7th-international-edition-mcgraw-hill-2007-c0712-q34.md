---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q34"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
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
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $G$ is a graph, then $\kappa(G) \le \lambda(G)$.

## Hint

Given a minimum edge cut $F$, delete one endpoint of each edge of $F$. At most $|F|$ vertices are deleted and the graph falls apart.

## Solution

If $G$ is disconnected or has a single vertex then $\kappa(G) = \lambda(G) = 0$. If $G = K_n$, then $\kappa(G) = \lambda(G) = n-1$. So assume $G$ is connected, not complete, and let $F$ be a minimum edge cut, $|F| = \lambda(G)$. Then $G - F$ is disconnected.

For each edge $e \in F$ choose one of its endpoints and let $S$ be the set of chosen endpoints, so $|S| \le |F| = \lambda(G)$. Every edge of $F$ has at least one endpoint in $S$, so $G - S$ contains no edge of $F$ and is a subgraph of $G - F$ (with some vertices deleted).

Deleting vertices from the disconnected graph $G - F$ cannot make it connected: if $G - S$ had at least two vertices, they lie in components inherited from $G - F$, and any path between different components would use an edge of $F$, none of which survives. Hence $G - S$ is disconnected, or has at most one vertex. In both cases $\kappa(G) \le |S| \le \lambda(G)$. $\blacksquare$
