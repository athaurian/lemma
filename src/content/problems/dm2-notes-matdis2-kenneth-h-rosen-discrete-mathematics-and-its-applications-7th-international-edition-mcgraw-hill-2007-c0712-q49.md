---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q49"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 4
question_label: "4"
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

![Graph of Exercise 4: six vertices a, b, c, d, e, f](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q49-fig1.svg)

## Hint

Count the odd-degree vertices: two odd vertices give an Euler path.

## Solution

Degrees: $\deg(a) = 4$, $\deg(b) = 4$, $\deg(c) = 3$, $\deg(d) = 2$, $\deg(e) = 4$, $\deg(f) = 3$.

There is no Euler circuit ($c$ and $f$ are odd), but there is an Euler path, which must start and end at $c$ and $f$. One is
$$f, e, c, d, a, b, f, a, e, b, c,$$
which uses each of the 10 edges exactly once.
