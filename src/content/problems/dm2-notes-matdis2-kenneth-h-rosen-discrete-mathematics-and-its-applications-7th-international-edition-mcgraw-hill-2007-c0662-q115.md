---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q115"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 6
question_label: "10.3 Exercise 6"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 696)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 2"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q111"
has_diagram: false
---

## Problem

Represent the graph in Exercise 2 with an adjacency matrix.

## Hint

Use the vertex order $a$, $b$, $c$, $d$, $e$ and mark each edge in both directions.

## Solution

The edges are $\{a,b\}$, $\{a,d\}$, $\{b,c\}$, $\{b,d\}$, $\{b,e\}$, $\{c,d\}$, $\{c,e\}$. With the vertices in the order $a,b,c,d,e$ the adjacency matrix is

$$\begin{pmatrix}0&1&0&1&0\\1&0&1&1&1\\0&1&0&0&1\\1&1&0&0&0\\0&1&1&0&0\end{pmatrix}$$
