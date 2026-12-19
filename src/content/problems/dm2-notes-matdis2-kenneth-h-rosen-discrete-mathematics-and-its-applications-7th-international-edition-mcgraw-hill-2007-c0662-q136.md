---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q136"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 27
question_label: "10.3 Exercise 27"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 697)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 13"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q122"
  - kind: problem
    label: "Exercise 14"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q123"
  - kind: problem
    label: "Exercise 15"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q124"
has_diagram: false
---

## Problem

Use an incidence matrix to represent the graphs in Exercises 13–15.

## Hint

For a multigraph, repeat a column for each parallel edge, and put a single $1$ in the column of a loop.

## Solution

For Exercise 13, with edges $\{a,c\}$, $\{b,c\}$, $\{b,d\}$, $\{b,d\}$, $\{c,d\}$ as columns, rows $a,b,c,d$:

$$\begin{pmatrix}1&0&0&0&0\\0&1&1&1&0\\1&1&0&0&1\\0&0&1&1&1\end{pmatrix}$$

For Exercise 14, with edges $\{a,b\}$, $\{a,b\}$, $\{c,d\}$, $\{c,d\}$, $\{a,d\}$, $\{b,c\}$ as columns:

$$\begin{pmatrix}1&1&0&0&1&0\\1&1&0&0&0&1\\0&0&1&1&0&1\\0&0&1&1&1&0\end{pmatrix}$$

For Exercise 15, with columns for the loops at $a,b,c,d$, then $\{a,c\}$, $\{a,c\}$, $\{b,d\}$, $\{b,d\}$, $\{a,d\}$, $\{b,c\}$:

$$\begin{pmatrix}1&0&0&0&1&1&0&0&1&0\\0&1&0&0&0&0&1&1&0&1\\0&0&1&0&1&1&0&0&0&1\\0&0&0&1&0&0&1&1&1&0\end{pmatrix}$$
