---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q133"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 24
question_label: "10.3 Exercise 24"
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
has_diagram: false
---

## Problem

In Exercises 22–24 draw the graph represented by the given adjacency matrix.

$$\begin{pmatrix} 0 & 2 & 3 & 0 \\ 1 & 2 & 2 & 1 \\ 2 & 1 & 1 & 0 \\ 1 & 0 & 0 & 2 \end{pmatrix}$$

## Hint

Read each row as the arcs leaving that vertex: two arcs $1 \to 2$ means the entry in row $1$, column $2$ is $2$.

## Solution

The graph has vertices $1,2,3,4$ and these arcs:

- $1 \to 2$: two
- $1 \to 3$: three
- $2 \to 1$: one
- $2 \to 3$: two
- $2 \to 4$: one
- $3 \to 1$: two
- $3 \to 2$: one
- $4 \to 1$: one
- loops: two at $2$, one at $3$, two at $4$
