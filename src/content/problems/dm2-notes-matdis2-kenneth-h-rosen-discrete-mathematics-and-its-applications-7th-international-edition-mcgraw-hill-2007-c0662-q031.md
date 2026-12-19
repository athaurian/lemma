---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q031"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 31
question_label: "10.1 Exercise 31"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 672)"
rubric_files: []
has_diagram: false
---

## Problem

Describe a graph model that represents traditional marriages between men and women. Does this graph have any special properties?

## Hint

Partition the vertices into men and women, and note that a person has at most one spouse.

## Solution

Use a bipartite graph with vertex set $M \cup W$ (men and women) and an edge between a man and a woman exactly when they are married. Every edge joins one man to one woman, so the graph is bipartite. Because each person has at most one spouse, every vertex has degree at most $1$: the edge set is a matching. If everyone in the group is married, it is a perfect matching between the two parts.
