---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q180"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 71
question_label: "10.3 Exercise 71"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Find a devil's pair for the test that checks the degree sequence (defined in the preamble to Exercise 36 in Section 10.2) in two graphs to make sure they agree.

## Hint

Two nonisomorphic graphs with the same degree sequence defeat the test.

## Solution

The pair $C_6$ and $C_3 \cup C_3$ works: both have degree sequence $2,2,2,2,2,2$, but one is a 6-cycle (connected) and the other is the disjoint union of two triangles. The degree-sequence test cannot tell them apart, yet they are not isomorphic.
