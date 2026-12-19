---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q35"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 56
question_label: "56"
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

Explain how Theorem 2 can be used to find the length of the shortest path from a vertex $v$ to a vertex $w$ in a graph.

## Hint

The number of paths of length $r$ from $v$ to $w$ is the $(v,w)$ entry of $A^r$. The shortest path length is the smallest $r$ with a nonzero entry.

## Solution

Theorem 2 says that if $A$ is the adjacency matrix of $G$, then the number of paths of length $r$ from $v_i$ to $v_j$ equals the entry $(A^r)_{ij}$.

So compute $A^2, A^3, \ldots$ and look at the $(v, w)$ entry: the length of a shortest path from $v$ to $w$ is the smallest $r \ge 1$ with $(A^r)_{vw} > 0$. For a graph with $n$ vertices only $r = 1, \ldots, n-1$ need to be checked, since a shortest path is simple and has at most $n-1$ edges. If all these entries are $0$ (and $v \neq w$), then $v$ and $w$ lie in different components and no path exists.
