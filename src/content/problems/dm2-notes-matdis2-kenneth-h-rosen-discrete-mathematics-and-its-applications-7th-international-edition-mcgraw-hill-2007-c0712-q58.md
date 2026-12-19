---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q58"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 13
question_label: "13"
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

![Exercise 13: a hexagram made of two overlapping triangles](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q58-fig1.svg)

## Hint

Treat the crossings as vertices: the picture is drawable in one stroke exactly when it is connected and has 0 or 2 odd vertices.

## Solution

Treat every intersection as a vertex. The six outer tips of the star have degree 2 and the six crossing points have degree 4. Every vertex has even degree and the picture is connected, so it can be drawn in one continuous motion without retracing (an Euler circuit): $\boxed{\text{yes}}$.
