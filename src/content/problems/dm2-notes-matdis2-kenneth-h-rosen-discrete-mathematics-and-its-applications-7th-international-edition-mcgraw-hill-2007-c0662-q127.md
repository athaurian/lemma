---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q127"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 18
question_label: "10.3 Exercise 18"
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

$$\begin{pmatrix} 0 & 1 & 3 & 0 & 4 \\ 1 & 2 & 1 & 3 & 0 \\ 3 & 1 & 1 & 0 & 1 \\ 0 & 3 & 0 & 0 & 2 \\ 4 & 0 & 1 & 2 & 3 \end{pmatrix}$$

## Hint

The diagonal gives loops at $2$, $3$ and $5$, and each off-diagonal entry gives that many parallel edges.

## Solution

The graph has vertices $1,2,3,4,5$ with the following edges: one edge $\{1,2\}$, three $\{1,3\}$, four $\{1,5\}$, a loop at $2$, one $\{2,3\}$, three $\{2,4\}$, a loop at $3$, one $\{3,5\}$, two $\{4,5\}$ and a loop at $5$.
