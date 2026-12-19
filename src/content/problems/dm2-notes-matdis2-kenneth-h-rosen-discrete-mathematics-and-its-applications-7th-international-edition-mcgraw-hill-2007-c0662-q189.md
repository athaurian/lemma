---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q189"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 8
question_label: "10.4 Exercise 8"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 710)"
rubric_files: []
has_diagram: false
---
## Problem

What do the connected components of a collaboration graph represent?

## Hint

In a collaboration graph the vertices are people, and two people are adjacent when they coauthored a paper.

## Solution

Two people lie in the same connected component exactly when a chain of coauthorship links the two of them. So the components represent the maximal groups of people who are connected through shared papers. Within one component every person is linked to every other by a sequence of collaborations, and separate components have no coauthorship chain between them.
