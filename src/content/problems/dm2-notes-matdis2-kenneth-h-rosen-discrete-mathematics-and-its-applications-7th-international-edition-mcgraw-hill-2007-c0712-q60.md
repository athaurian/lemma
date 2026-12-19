---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q60"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 15
question_label: "15"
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
---

## Problem

In Exercises 13–15 determine whether the picture shown can be drawn with a pencil in a continuous motion without lifting the pencil or retracing part of the picture.

![Exercise 15: a rectangle with both diagonals, a roof on top and a vertical pole above the apex](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q60-fig1.svg)

## Hint

Count the odd vertices: the ends of the pole and the roof apex.

## Solution

Treat every intersection as a vertex. The rectangle corners have degree 4 (two sides, one diagonal and one roof edge), the crossing of the diagonals has degree 4, and the apex of the roof has degree 3 (two roof edges and the pole). The top of the pole has degree 1. Only the apex and the top of the pole are odd, so the picture has an Euler path and can be drawn in one continuous motion, starting at the top of the pole and ending at the apex (or the reverse): $\boxed{\text{yes}}$.
