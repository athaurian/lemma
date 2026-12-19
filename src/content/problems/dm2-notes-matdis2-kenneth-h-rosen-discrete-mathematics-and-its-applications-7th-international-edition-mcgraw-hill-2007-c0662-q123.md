---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q123"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 14
question_label: "10.3 Exercise 14"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 696)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 13–15 represent the given graph using an adjacency matrix.

**14.**

![Graph for Exercise 14](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q123-fig1-fallback.png)

## Hint

A multigraph has an adjacency matrix whose entries count parallel edges.

## Solution

The edges are two parallel edges between $a$ and $b$, two between $c$ and $d$, one edge $\{a,d\}$ and one edge $\{b,c\}$. With vertices in the order $a,b,c,d$:

$$\begin{pmatrix}0&2&0&1\\2&0&1&0\\0&1&0&2\\1&0&2&0\end{pmatrix}$$
