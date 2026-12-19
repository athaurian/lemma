---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 31–33 find all the cut vertices of the given graph.

![Graph of Exercise 31: a triangle a, b, c with a square c, d, e, f attached at c](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q10-fig1.svg)

## Hint

A vertex is a cut vertex when deleting it breaks the graph into pieces. Look for the vertex where two cycles meet.

## Solution

The graph consists of the triangle $a, b, c$ and the 4-cycle $c, d, e, f$ sharing the single vertex $c$.

- Removing $c$ separates $\{a, b\}$ from $\{d, e, f\}$, so $c$ is a cut vertex.
- Removing $a$ (or $b$) leaves the triangle path through $c$ plus the 4-cycle, connected.
- Removing any of $d, e, f$ leaves the triangle, the remaining path of the 4-cycle, and $c$, still connected.

So the only cut vertex is $\boxed{c}$.
