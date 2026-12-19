---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q125"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 16
question_label: "10.3 Exercise 16"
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
has_diagram: false
---

## Problem

In Exercises 16–18 draw an undirected graph represented by the given adjacency matrix.

$$\begin{pmatrix} 1 & 3 & 2 \\ 3 & 0 & 4 \\ 2 & 4 & 0 \end{pmatrix}$$

## Hint

Entry $(i,j)$ is the number of edges between vertices $i$ and $j$, and the diagonal counts loops.

## Solution

The graph has vertices $1,2,3$, with these multiplicities:

- loop at $1$: $1$
- $\{1,2\}$: $3$
- $\{1,3\}$: $2$
- $\{2,3\}$: $4$

It is an undirected multigraph with a loop.
