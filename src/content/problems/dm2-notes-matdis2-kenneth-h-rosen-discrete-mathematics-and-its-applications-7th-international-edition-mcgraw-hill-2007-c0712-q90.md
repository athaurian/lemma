---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q90"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For which values of $m$ and $n$ does the complete bipartite graph $K_{m,n}$ have a Hamilton circuit?

## Hint

A Hamilton circuit in a bipartite graph alternates between the two parts, so the parts must have equal size, and each needs at least two vertices.

## Solution

A circuit alternates between the two parts, so it visits the same number of vertices of each part: $m = n$ is necessary. If $m = n = 1$, $K_{1,1} = K_2$ has no circuit (a circuit needs at least three vertices), so we need $m = n \ge 2$.

Conversely, if $m = n \ge 2$ with parts $a_1, \ldots, a_m$ and $b_1, \ldots, b_m$, then $a_1, b_1, a_2, b_2, \ldots, a_m, b_m, a_1$ is a Hamilton circuit.

So $K_{m,n}$ has a Hamilton circuit exactly when $\boxed{m = n \ge 2}$.
