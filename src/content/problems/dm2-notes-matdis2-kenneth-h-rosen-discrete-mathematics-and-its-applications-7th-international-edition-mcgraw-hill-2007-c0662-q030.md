---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q030"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 30
question_label: "10.1 Exercise 30"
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

Describe a graph model that represents the positive recommendations of movie critics, using vertices to represent both these critics and all movies that are currently being shown.

## Hint

A recommendation goes from a critic to a movie.

## Solution

Use a directed graph whose vertices are the critics together with the currently showing movies, and put an edge $c \to m$ when critic $c$ recommends movie $m$. Edges are directed because recommendations go only from critics to movies. No multiple edges are needed (a critic either recommends a movie or not), and there are no loops (a critic is not a movie). If a critic can give several ratings of the same movie, label the edge with the rating instead of adding parallel edges.
