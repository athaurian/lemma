---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q51"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 6
question_label: "6"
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
audit_notes:
  - "Graph rebuilt from the PDF vector drawing commands and checked against the page render."
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 1–8 determine whether the given graph has an Euler circuit. Construct such a circuit when one exists. If no Euler circuit exists, determine whether the graph has an Euler path and construct such a path if one exists.

![Graph of Exercise 6: nine vertices a to i with one curved edge from a to d](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q51-fig1.svg)

## Hint

Compute all degrees. Odd vertices must be the endpoints of an Euler path.

## Solution

Degrees: $\deg(a) = 4$, $\deg(b) = 3$, $\deg(c) = 3$, $\deg(d) = 6$, $\deg(e) = 2$, $\deg(f) = 2$, $\deg(g) = 2$, $\deg(h) = 2$, $\deg(i) = 6$.

There is no Euler circuit (four odd vertices would be needed... in fact $b$ and $c$ are odd), but since exactly two vertices, $b$ and $c$, have odd degree, an Euler path exists. One is
$$b, i, g, d, c, i, h, a, d, e, f, d, i, a, b, c,$$
which uses each of the 15 edges exactly once.
