---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q81"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 36
question_label: "36"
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
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 30–36 determine whether the given graph has a Hamilton circuit. If it does, find such a circuit. If it does not, give an argument to show why no such circuit exists.

![Graph of Exercise 36: a 3 by 3 grid with both diagonals drawn in each cell](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q81-fig1.svg)

## Hint

Search for a circuit that snakes through the grid.

## Solution

A Hamilton circuit exists:
$$a, e, b, c, f, i, h, g, d, a.$$
Checking each step: $a$-$e$, $e$-$b$, $b$-$c$, $c$-$f$, $f$-$i$, $i$-$h$, $h$-$g$, $g$-$d$, $d$-$a$ are all edges, all nine vertices are visited once, and the path returns to $a$.
