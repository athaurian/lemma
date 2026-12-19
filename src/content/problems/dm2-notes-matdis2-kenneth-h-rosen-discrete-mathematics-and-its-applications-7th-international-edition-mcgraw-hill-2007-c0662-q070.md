---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q070"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 34
question_label: "10.2 Exercise 34"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

Let $n$ be a positive integer. Show that a subgraph induced by a nonempty subset of the vertex set of $K_n$ is a complete graph.

## Hint

In K_n every two vertices are adjacent, so this stays true inside any subset.

## Solution

Let $W$ be a nonempty subset of the vertices of $K_n$. In $K_n$ every pair of distinct vertices is joined by an edge, so any two vertices of $W$ are adjacent. The subgraph induced by $W$ therefore contains every edge between vertices of $W$ and nothing else, i.e., it is the complete graph $K_{|W|}$.
