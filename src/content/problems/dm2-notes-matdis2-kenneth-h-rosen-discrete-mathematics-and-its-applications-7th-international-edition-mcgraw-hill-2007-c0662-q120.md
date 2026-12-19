---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q120"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 11
question_label: "10.3 Exercise 11"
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
has_diagram: false
---

## Problem

In Exercises 10–12 draw a graph with the given adjacency matrix.

$$\begin{pmatrix} 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$$

## Hint

Collect one edge for every off-diagonal $1$, and remember that a symmetric matrix gives an undirected graph.

## Solution

The nonzero off-diagonal entries give the edges $\{1,3\}$, $\{1,4\}$, $\{2,3\}$ and $\{3,4\}$. So the graph has vertices $1,2,3,4$ and these four edges, containing the triangle $1 - 3 - 4 - 1$ with the pendant edge $2 - 3$.
