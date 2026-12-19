---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q137"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 28
question_label: "10.3 Exercise 28"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 697)"
rubric_files: []
has_diagram: false
---

## Problem

What is the sum of the entries in a row of the adjacency matrix for an undirected graph? For a directed graph?

## Hint

Count what a $1$ in a fixed row means.

## Solution

For an undirected graph the row for vertex $v$ contains a $1$ for every edge incident with $v$ (twice for a loop, since a loop contributes $2$ to the degree), so the row sum is the degree of $v$.

For a directed graph the row for $v$ has a $1$ for every arc leaving $v$, so the row sum is the out-degree of $v$.
