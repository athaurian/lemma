---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q135"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 26
question_label: "10.3 Exercise 26"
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
references:
  - kind: problem
    label: "Exercise 1"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q110"
  - kind: problem
    label: "Exercise 2"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q111"
has_diagram: false
---

## Problem

Use an incidence matrix to represent the graphs in Exercises 1 and 2.

## Hint

Give one column per edge with a $1$ in the two rows of its endpoints.

## Solution

For the graph of Exercise 1 (vertices $a,b,c,d$ and edges $\{a,b\}$, $\{a,c\}$, $\{a,d\}$, $\{b,d\}$, $\{c,d\}$), using these edges as columns in that order:

$$\begin{pmatrix}1&1&1&0&0\\1&0&0&1&0\\0&1&0&0&1\\0&0&1&1&1\end{pmatrix}$$

For the graph of Exercise 2 (vertices $a,b,c,d,e$ and edges $\{a,b\}$, $\{a,d\}$, $\{b,c\}$, $\{b,d\}$, $\{b,e\}$, $\{c,d\}$, $\{c,e\}$), using these edges as columns in that order:

$$\begin{pmatrix}1&1&0&0&0&0&0\\1&0&1&1&1&0&0\\0&0&1&0&0&1&1\\0&1&0&1&0&1&0\\0&0&0&0&1&0&1\end{pmatrix}$$
