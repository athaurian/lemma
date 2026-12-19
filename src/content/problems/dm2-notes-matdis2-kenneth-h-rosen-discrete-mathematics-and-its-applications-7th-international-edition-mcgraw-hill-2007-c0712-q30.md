---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q30"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 51
question_label: "51"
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

Show that if $G$ is a connected graph, then it is possible to remove vertices to disconnect $G$ if and only if $G$ is not a complete graph.

## Hint

Removing vertices from a complete graph always leaves a complete graph. In a non-complete graph, keep a nonadjacent pair and delete everything else.

## Solution

($\Rightarrow$) If $G = K_n$ is complete, then deleting any set of vertices leaves $K_{n-j}$ for some $j$, which is connected (or has at most one vertex). So no removal of vertices disconnects $K_n$.

($\Leftarrow$) Suppose $G$ is connected but not complete. Then there are nonadjacent vertices $u, v$. Remove all vertices other than $u$ and $v$: the remaining graph has two vertices and no edge between them, so it is disconnected. Hence vertices can be removed to disconnect $G$. $\blacksquare$
