---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q129"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 20
question_label: "10.3 Exercise 20"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 697)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

In Exercises 19–21 find the adjacency matrix of the given directed multigraph with respect to the vertices listed in alphabetical order.

**20.**

![Graph for Exercise 20](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q129-fig1-fallback.png)

## Hint

Count arcs from row vertex to column vertex, including the loops at $a$, $b$ and $d$.

## Solution

The arcs are $a \to b$, $a \to c$, $a \to d$, $c \to a$, $d \to b$, $d \to c$, $b \to d$, and the loops at $a$, $b$, $d$. With vertices in alphabetical order $a,b,c,d$:

$$\begin{pmatrix}1&1&1&1\\0&1&0&1\\1&0&0&0\\0&1&1&1\end{pmatrix}$$
