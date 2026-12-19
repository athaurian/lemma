---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q50"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 5
question_label: "5"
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

![Graph of Exercise 5: five vertices a, b, c, d, e; the edges a-e and c-d are repeated](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q50-fig1.svg)

## Hint

All degrees are even, so an Euler circuit exists. Note that the graph is a multigraph: there are parallel edges between $a$ and $e$ and between $c$ and $d$.

## Solution

Degrees: $\deg(a) = 4$, $\deg(b) = 4$, $\deg(c) = 4$, $\deg(d) = 4$, $\deg(e) = 6$ (counting parallel edges). Every vertex has even degree and the graph is connected, so an Euler circuit exists. One is
$$a, b, c, d, c, e, d, b, e, a, e, a,$$
which uses each of the 11 edges exactly once - including the three parallel edges between $a$ and $e$ and the two between $c$ and $d$.
