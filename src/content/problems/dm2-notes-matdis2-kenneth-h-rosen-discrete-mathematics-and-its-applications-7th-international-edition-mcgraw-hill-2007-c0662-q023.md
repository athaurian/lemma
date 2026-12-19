---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q023"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 23
question_label: "10.1 Exercise 23"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

Explain how the two telephone call graphs for calls made during the month of January and calls made during the month of February can be used to determine the new telephone numbers of people who have changed their telephone numbers.

## Hint

A changed number keeps its calling pattern but changes its label. Compare the neighborhoods of vertices that vanish in February with those of vertices that appear.

## Solution

Build the directed multigraph of January and the one of February with the same vertex set of numbers. A person who changed number leaves a vertex $v$ in the January graph with a certain set of in- and out-neighbors and multiplicities, and appears in the February graph as a new vertex $w$ with the same incident call pattern (the same people, in the same directions, with the same multiplicities). Matching each January vertex that disappears with a February vertex that appears and has an identical neighborhood pattern identifies the new number. Isolated or low-degree numbers may be ambiguous, so the method is reliable for numbers with distinctive calling patterns.
