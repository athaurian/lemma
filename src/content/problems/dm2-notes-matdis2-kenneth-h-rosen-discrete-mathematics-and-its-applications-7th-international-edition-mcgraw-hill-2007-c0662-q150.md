---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q150"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 41
question_label: "10.3 Exercise 41"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 34–44 determine whether the given pair of graphs is isomorphic. Exhibit an isomorphism or provide a rigorous argument that none exists.

**41.**

![Pair of graphs for Exercise 41](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q150-fig1-fallback.png)

## Hint

The degree sequences agree, so examine where the leaves are attached.

## Solution

Both graphs are trees with degree sequence $3,3,2,2,1,1,1,1$, so a closer argument is needed. In the left graph the leaf $u_1$ is adjacent to the degree-$2$ vertex $u_2$. In the right graph every leaf ($v_1$, $v_3$, $v_7$, $v_8$) is adjacent to a vertex of degree $3$ ($v_2$ or $v_6$). An isomorphism preserves degrees, so it would have to map the leaf $u_1$ to a leaf, and its neighbor $u_2$ (degree $2$) to the neighbor of that leaf (degree $3$), which is impossible. Hence the graphs are not isomorphic.
