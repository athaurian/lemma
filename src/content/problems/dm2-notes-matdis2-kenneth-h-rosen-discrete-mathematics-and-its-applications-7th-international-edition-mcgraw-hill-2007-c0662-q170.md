---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q170"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 61
question_label: "10.3 Exercise 61"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 61–64 determine whether the given pair of directed graphs are isomorphic. (See Exercise 60.)

**61.**

![Pair of directed graphs for Exercise 61](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q170-fig1-fallback.png)

## Hint

Compute the out-degree of every vertex, counting a loop once.

## Solution

In the left graph the out-degrees are $1, 3, 3, 0$ ( $u_1, u_2, u_3, u_4$, where the loop at $u_2$ contributes $1$). In the right graph they are $1, 3, 1, 2$ ( $v_1, v_2, v_3, v_4$, with a loop at $v_4$). The out-degree multisets $\{3,3,1,0\}$ and $\{3,2,1,1\}$ differ, so the directed graphs are not isomorphic.
