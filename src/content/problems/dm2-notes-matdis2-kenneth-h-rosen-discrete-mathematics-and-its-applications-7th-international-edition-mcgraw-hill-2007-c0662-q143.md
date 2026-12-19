---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q143"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 34
question_label: "10.3 Exercise 34"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 697)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 34–44 determine whether the given pair of graphs is isomorphic. Exhibit an isomorphism or provide a rigorous argument that none exists.

**34.**

![Pair of graphs for Exercise 34](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q143-fig1-fallback.png)

## Hint

Count degrees on both sides, then try to match vertices of equal degree.

## Solution

Both graphs are paths on five vertices, so they are isomorphic. An explicit isomorphism is

$$u_1 \mapsto v_1,\quad u_2 \mapsto v_2,\quad u_3 \mapsto v_4,\quad u_4 \mapsto v_5,\quad u_5 \mapsto v_3.$$

Indeed the path $u_1 u_2 u_3 u_4 u_5$ maps to the path $v_1 v_2 v_4 v_5 v_3$, which is exactly the edge list of the second graph.
