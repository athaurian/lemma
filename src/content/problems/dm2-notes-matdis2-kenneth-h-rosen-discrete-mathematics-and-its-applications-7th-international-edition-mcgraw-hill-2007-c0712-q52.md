---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q52"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 7
question_label: "7"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 724)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 1–8 determine whether the given graph has an Euler circuit. Construct such a circuit when one exists. If no Euler circuit exists, determine whether the graph has an Euler path and construct such a path if one exists.

![Graph of Exercise 7: nine vertices a to i, a rectangular multigraph with curved edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q52-fig1.svg)

## Hint

All degrees are even, so an Euler circuit exists.

## Solution

Degrees: $\deg(a) = 4$, $\deg(b) = 4$, $\deg(c) = 6$, $\deg(d) = 4$, $\deg(e) = 4$, $\deg(f) = 2$, $\deg(g) = 4$, $\deg(h) = 6$, $\deg(i) = 4$. Every vertex is even and the graph is connected, so an Euler circuit exists. One is
$$a, b, c, e, f, g, c, d, e, h, g, d, h, b, i, a, h, i, c, a.$$
