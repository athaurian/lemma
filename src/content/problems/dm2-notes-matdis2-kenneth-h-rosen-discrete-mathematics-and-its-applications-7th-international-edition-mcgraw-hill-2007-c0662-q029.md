---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q029"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 29
question_label: "10.1 Exercise 29"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 672)"
rubric_files: []
has_diagram: false
---

## Problem

For each course at a university, there may be one or more other courses that are its prerequisites. How can a graph be used to model these courses and which courses are prerequisites for which courses? Should edges be directed or undirected? Looking at the graph model, how can we find courses that do not have any prerequisites and how can we find courses that are not the prerequisite for any other courses?

## Hint

Prerequisite is not symmetric: if B requires A, A does not require B. Use in-degree and out-degree.

## Solution

Use a directed graph with one vertex per course and an edge $A \to B$ when $A$ is a prerequisite of $B$. The edges are directed because the relation is not symmetric (and there are no loops, since a course is not its own prerequisite; multiple edges are unnecessary). A course with no prerequisites has in-degree $0$ (no course points into it), and a course that is not a prerequisite of any other course has out-degree $0$ (no edge leaves it).
