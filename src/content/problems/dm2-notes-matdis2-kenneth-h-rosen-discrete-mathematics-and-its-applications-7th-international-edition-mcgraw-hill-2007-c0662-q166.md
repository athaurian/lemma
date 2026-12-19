---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q166"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 57
question_label: "10.3 Exercise 57"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q166.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Are the simple graphs with the following adjacency matrices isomorphic?

a) $\left(\begin{pmatrix}0&0&1\\0&0&1\\1&1&0\end{pmatrix},\ \begin{pmatrix}0&1&1\\1&0&0\\1&0&0\end{pmatrix}\right)$

b) $\left(\begin{pmatrix}0&1&0&1\\1&0&0&1\\0&0&0&1\\1&1&1&0\end{pmatrix},\ \begin{pmatrix}0&1&1&1\\1&0&0&1\\1&0&0&1\\1&1&1&0\end{pmatrix}\right)$

c) $\left(\begin{pmatrix}0&1&1&0\\1&0&0&1\\1&0&0&1\\0&1&1&0\end{pmatrix},\ \begin{pmatrix}0&1&0&1\\1&0&0&0\\0&0&0&1\\1&0&1&0\end{pmatrix}\right)$

## Hint

Compare degree sequences first, then look for an explicit renaming of vertices.

## Solution

a) Yes. Both graphs are paths on three vertices: in the first matrix the vertex $3$ is adjacent to $1$ and $2$, in the second the vertex $1$ is adjacent to $2$ and $3$. The map $1 \mapsto 3$, $2 \mapsto 2$, $3 \mapsto 1$ is an isomorphism.

b) No. The first graph has degree sequence $3,2,2,1$, the second has $3,3,2,2$ (the first vertex of the second matrix is adjacent to all three others). Different degree sequences mean the graphs are not isomorphic.

c) No. The first graph is $C_4$ (every vertex has degree $2$), while the second is a path $P_4$ on four vertices: its vertices have degrees $2,1,1,2$. A cycle and a path are not isomorphic.
