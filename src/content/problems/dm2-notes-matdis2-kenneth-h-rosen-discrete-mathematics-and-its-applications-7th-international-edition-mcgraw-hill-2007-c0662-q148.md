---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q148"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 39
question_label: "10.3 Exercise 39"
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

**39.**

![Pair of graphs for Exercise 39](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q148-fig1-fallback.png)

## Hint

Both graphs are 3-regular on six vertices. Look for triangles to identify them.

## Solution

The graphs are isomorphic. Both are the triangular prism: 3-regular on six vertices and containing exactly two disjoint triangles (on the left $u_4 u_5 u_3$ and $u_1 u_2 u_6$, on the right $v_1 v_5 v_2$ and $v_4 v_6 v_3$). An isomorphism is

$$u_1 \mapsto v_1,\quad u_2 \mapsto v_2,\quad u_3 \mapsto v_3,\quad u_4 \mapsto v_4,\quad u_5 \mapsto v_6,\quad u_6 \mapsto v_5.$$
