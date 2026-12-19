---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q48"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 3
question_label: "3"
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

![Graph of Exercise 3: five vertices a, b, c, d, e](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q48-fig1.svg)

## Hint

Exactly two odd vertices means an Euler path joining them.

## Solution

Degrees: $\deg(a) = 3$, $\deg(b) = 2$, $\deg(c) = 2$, $\deg(d) = 3$, $\deg(e) = 2$. There is no Euler circuit (odd vertices $a, d$), but an Euler path exists. One is
$$a, c, d, b, a, e, d,$$
which uses each of the six edges exactly once.
