---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q47"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 2
question_label: "2"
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

![Graph of Exercise 2: a 3 by 3 grid with diagonals b-d and f-h](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q47-fig1.svg)

## Hint

All degrees even: an Euler circuit exists. Build it by walking the grid.

## Solution

Degrees: $\deg(a) = \deg(c) = \deg(g) = \deg(i) = 2$ and $\deg(b) = \deg(d) = \deg(e) = \deg(f) = \deg(h) = 4$. Every vertex has even degree and the graph is connected, so an Euler circuit exists. One is
$$a, d, b, e, h, f, i, h, g, d, e, f, c, b, a.$$
Each of the 14 edges is used exactly once and the circuit returns to $a$.
