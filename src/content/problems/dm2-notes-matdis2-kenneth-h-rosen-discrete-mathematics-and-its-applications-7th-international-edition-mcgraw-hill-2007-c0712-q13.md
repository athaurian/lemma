---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: problem
    label: "Exercises 31-33"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q10"
  - kind: problem
    label: "Exercises 31-33"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q11"
  - kind: problem
    label: "Exercises 31-33"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q12"
has_diagram: false
has_illegible: false
---

## Problem

Find all the cut edges in the graphs in Exercises 31–33.

## Hint

An edge is a cut edge exactly when its removal disconnects the graph, equivalently when it lies on no cycle (Exercise 38). Look at the edges that are not part of any cycle in each of the three graphs.

## Solution

Exercise 31's graph is a triangle and a 4-cycle sharing the vertex $c$. Every edge lies on one of the two cycles, so there are $\boxed{\text{no cut edges}}$.

Exercise 32's graph is two triangles joined by the single edge $\{c, d\}$. That joining edge lies on no cycle, so the cut edge is $\boxed{\{c, d\}}$.

Exercise 33's graph has edges $a b, b c, c d, c e, e g, f g, f e, e i, i h$. The edges lying on no cycle are exactly the ones on the chains that hang off the cyclic core: $\boxed{\{a, b\}, \{b, c\}, \{c, d\}, \{c, e\}, \{e, i\}, \{i, h\}}$. Indeed the only cycle is the triangle $e, f, g$, and every other edge is a bridge: removing any of them separates the part beyond it from the rest.
