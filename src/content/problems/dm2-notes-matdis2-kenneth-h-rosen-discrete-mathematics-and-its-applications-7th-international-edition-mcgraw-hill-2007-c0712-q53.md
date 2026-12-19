---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q53"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 8
question_label: "8"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 725)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Graph rebuilt from the PDF vector drawing commands and checked against the page render."
---

## Problem

In Exercises 1–8 determine whether the given graph has an Euler circuit. Construct such a circuit when one exists. If no Euler circuit exists, determine whether the graph has an Euler path and construct such a path if one exists.

![Graph of Exercise 8: a 3 by 5 grid with extra edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q53-fig1.svg)

## Hint

All vertices have even degree if and only if an Euler circuit exists.

## Solution

Every vertex has even degree: $a, e, k, o$ have degree 2 and all other vertices have degree 4. The graph is connected, so an Euler circuit exists. One is
$$a, b, c, j, o, n, l, m, n, i, j, e, d, i, h, m, f, k, l, g, h, c, d, b, g, f, a,$$
which uses each of the 26 edges exactly once and returns to $a$.
