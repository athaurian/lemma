---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q93"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Can you find a simple graph with $n$ vertices with $n \ge 3$ that does not have a Hamilton circuit, yet the degree of every vertex in the graph is at least $(n-1)/2$?

## Hint

Glue two copies of $K_4$ together at a single vertex.

## Solution

Yes. Take two copies of $K_4$ sharing exactly one vertex $v$. Then $n = 7$, $\deg(v) = 6$ and every other vertex has degree $3 = (n-1)/2$, so every degree is at least $(n-1)/2$.

There is no Hamilton circuit: a Hamilton circuit through $v$ would leave $v$ and, using each of the other 6 vertices exactly once, return to $v$, so $C - v$ would be a single path through the remaining 6 vertices. But the remaining graph is two disjoint triangles, which is disconnected, so no such path exists.

This shows the bound in Dirac's theorem is sharp: degree at least $n/2$ guarantees a Hamilton circuit, but $(n-1)/2$ does not.
