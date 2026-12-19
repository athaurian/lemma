---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q59"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 14
question_label: "14"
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

![Exercise 14: three nested squares crossed by a vertical line](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q59-fig1.svg)

## Hint

Count odd-degree vertices at the ends of the vertical line.

## Solution

Treat every intersection as a vertex. Each crossing of the vertical line with a square side has degree 4 (even), and the corners of the squares have degree 2 (even). Only the two ends of the vertical line have degree 1, so exactly two vertices are odd. The picture is connected, so it can be drawn in one continuous motion (an Euler path from one end of the line to the other): $\boxed{\text{yes}}$.
