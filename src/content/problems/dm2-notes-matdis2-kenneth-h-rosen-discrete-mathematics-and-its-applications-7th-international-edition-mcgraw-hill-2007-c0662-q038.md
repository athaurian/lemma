---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q038"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 2
question_label: "10.2 Exercise 2"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 686)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 1–3 find the number of vertices, the number of edges, and the degree of each vertex in the given undirected graph. Identify all isolated and pendant vertices.

![Undirected multigraph for Exercise 2 with loops and parallel edges](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q038-fig1-fallback.png)

## Hint

A loop contributes 2 to the degree of its vertex, and each parallel edge counts separately.

## Solution

There are $5$ vertices ($a,b,c,d,e$) and $12$ edges: a loop at $a$, three edges between $a$ and $b$, one edge $a$–$e$, one edge $b$–$d$, one edge $b$–$c$, one edge $d$–$e$, three edges between $c$ and $d$, and a loop at $c$.
Degrees: $\deg(a)=2+3+1=6$, $\deg(b)=3+1+1=5$, $\deg(c)=3+1+2=6$, $\deg(d)=1+1+3=5$, $\deg(e)=1+1=2$.
There are no isolated vertices and no pendant vertices. (Check: $6+5+6+5+2=24=2\cdot 12$.)
