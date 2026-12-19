---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q158"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 49
question_label: "10.3 Exercise 49"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the vertices of a bipartite graph with two or more vertices can be ordered so that its adjacency matrix has the form

$$\begin{pmatrix} 0 & A \\ B & 0 \end{pmatrix},$$

where the four entries shown are rectangular blocks.

## Hint

Order the vertices of one part of the bipartition first, then the other part.

## Solution

Let $V_1$ and $V_2$ be the two parts of the bipartition, and order the vertices as $V_1$ followed by $V_2$. Every edge joins a vertex of $V_1$ to a vertex of $V_2$, so no entry inside the $V_1$ block or inside the $V_2$ block is nonzero: the top-left and bottom-right blocks are zero. The top-right block $A$ records edges between $V_1$ (rows) and $V_2$ (columns), and the bottom-left block $B$ records the same edges from the other side, so $B = A^{T}$. Hence the adjacency matrix has the required form.
