---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q167"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 58
question_label: "10.3 Exercise 58"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q167.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the graphs without loops with these incidence matrices are isomorphic.

a) $\left(\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix},\ \begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix}\right)$

b) $\left(\begin{pmatrix}1&1&0&0&0\\1&0&1&0&1\\0&0&0&1&1\\0&1&1&1&0\end{pmatrix},\ \begin{pmatrix}0&1&0&0&1\\0&1&1&1&0\\1&0&0&1&0\\1&0&1&0&1\end{pmatrix}\right)$

## Hint

Each column of an incidence matrix is an edge, given by the two rows containing its $1$s. Extract the edge sets.

## Solution

a) Yes. The first matrix has edges $\{1,3\}$, $\{2,3\}$, $\{1,2\}$ and the second has $\{1,2\}$, $\{1,3\}$, $\{2,3\}$: both are the graph $K_3$ with its three edges listed in a different order.

b) Yes. The first matrix has edges $\{1,2\}$, $\{1,4\}$, $\{2,4\}$, $\{3,4\}$, $\{2,3\}$ and the second has $\{3,4\}$, $\{1,2\}$, $\{2,4\}$, $\{2,3\}$, $\{1,4\}$. These are the same five edges, so the two graphs are identical after reordering the edges, and they are isomorphic.
