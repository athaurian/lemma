---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q151"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 42
question_label: "10.3 Exercise 42"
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

**42.**

![Pair of graphs for Exercise 42](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q151-fig1-fallback.png)

## Hint

The degree sequences agree. Check whether the two vertices of maximum degree are adjacent.

## Solution

Both graphs have degree sequence $4,4,3,1,1,1,1,1,1,1$. In the left graph the two vertices of degree $4$, $u_2$ and $u_3$, are adjacent. In the right graph the vertices of degree $4$ are $v_2$ and $v_4$, and $v_2$ is adjacent to $v_1, v_6, v_8, v_3$ while $v_4$ is adjacent to $v_7, v_3, v_10, v_5$, so they are not adjacent. Adjacency of the maximum-degree vertices is preserved by isomorphism, so the graphs are not isomorphic.
