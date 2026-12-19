---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q028"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 28
question_label: "10.1 Exercise 28"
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

Describe a graph model that represents a subway system in a large city. Should edges be directed or undirected? Should multiple edges be allowed? Should loops be allowed?

## Hint

Stations are vertices, the track between two consecutive stations is an edge, and several lines can share the same track segment.

## Solution

Use an undirected multigraph: one vertex per station, and one edge between two stations whenever they are consecutive stops on a line. Edges are undirected because trains run in both directions on a line. Multiple edges are allowed because several lines may connect the same pair of stations. Loops are not needed (a line does not stop twice at the same station consecutively). If the model must record line identity or direction of travel, label the edges or use a directed multigraph instead.
