---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q21"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 42
question_label: "42"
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

Show that if a connected simple graph $G$ is the union of the graphs $G_1$ and $G_2$, then $G_1$ and $G_2$ have at least one common vertex.

## Hint

If the two graphs had disjoint vertex sets, no edge of $G$ would join a vertex of $G_1$ to a vertex of $G_2$.

## Solution

Suppose, for contradiction, that $G_1$ and $G_2$ have no vertex in common. Every edge of $G = G_1 \cup G_2$ lies inside $G_1$ or inside $G_2$, so no edge joins a vertex of $G_1$ to a vertex of $G_2$. Both graphs are nonempty (they have vertices), so take $u \in V(G_1)$ and $v \in V(G_2)$: no path in $G$ can connect $u$ to $v$, because any path would need an edge crossing between the two vertex sets. This contradicts that $G$ is connected. Hence $G_1$ and $G_2$ share at least one vertex. $\blacksquare$
