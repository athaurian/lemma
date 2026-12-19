---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q015"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 15
question_label: "10.1 Exercise 15"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

Construct a niche overlap graph for six species of birds, where the hermit thrush competes with the robin and with the blue jay, the robin also competes with the mockingbird, the mockingbird also competes with the blue jay, and the nuthatch competes with the hairy woodpecker.

## Hint

Make one vertex per species and join two vertices exactly when the corresponding species compete.

## Solution

The vertices are hermit thrush ($H$), robin ($R$), blue jay ($B$), mockingbird ($M$), nuthatch ($N$) and hairy woodpecker ($W$). The edges are $\{H,R\}$, $\{H,B\}$, $\{R,M\}$, $\{M,B\}$ and $\{N,W\}$. This is a simple undirected graph: no species competes with itself, and no pair is listed twice. The component $H-R-M-B-H$ is a cycle $C_4$, and the pair $N-W$ is a separate component $K_2$.
