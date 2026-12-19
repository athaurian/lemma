---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q116"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 7
question_label: "10.3 Exercise 7"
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
references:
  - kind: problem
    label: "Exercise 3"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q112"
has_diagram: false
---

## Problem

Represent the graph in Exercise 3 with an adjacency matrix.

## Hint

The graph is directed, so the entry in row $i$, column $j$ counts the arcs from $i$ to $j$, and a loop gives a $1$ on the diagonal.

## Solution

From the arcs $a \to a$, $a \to b$, $a \to c$, $a \to d$, $b \to d$, $c \to a$, $c \to b$, $d \to b$, $d \to c$, $d \to d$, with vertices in the order $a,b,c,d$:

$$\begin{pmatrix}1&1&1&1\\0&0&0&1\\1&1&0&0\\0&1&1&1\end{pmatrix}$$
