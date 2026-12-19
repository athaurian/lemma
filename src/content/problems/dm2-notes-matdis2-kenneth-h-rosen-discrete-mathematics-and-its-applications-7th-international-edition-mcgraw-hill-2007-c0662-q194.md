---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q194"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 13
question_label: "10.4 Exercise 13"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: false
---
## Problem

What do the strongly connected components of a telephone call graph represent?

## Hint

The vertices are telephone numbers, and an arc $u \to v$ means that $u$ called $v$.

## Solution

Two numbers are mutually reachable exactly when each can be reached from the other by following a chain of calls. So the strongly connected components represent the maximal sets of telephone numbers such that for any two numbers in a set a chain of calls leads from one to the other in both directions. Across different components such two-way chains do not exist.
