---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q98"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 53
question_label: "53"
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

Give a variant of Fleury's algorithm to produce Euler paths.

## Hint

Apply the algorithm for Euler circuits after adding one edge joining the two odd vertices.

## Solution

If the connected multigraph has exactly two odd-degree vertices $s$ and $t$:

1. Add a new edge $\{t, s\}$ so that all degrees become even.
2. Run Fleury's algorithm for Euler circuits, starting at $s$.
3. Delete the added edge from the resulting circuit: what remains is an Euler path from $s$ to $t$.

Equivalently, run Fleury directly from $s$, applying the same rule (avoid a cut edge of the remaining graph unless there is no alternative) and stop when every edge has been used: the walk must terminate at $t$.

If no vertex has odd degree, the Euler circuit produced by the original algorithm is also an Euler path, so no variant is needed.
