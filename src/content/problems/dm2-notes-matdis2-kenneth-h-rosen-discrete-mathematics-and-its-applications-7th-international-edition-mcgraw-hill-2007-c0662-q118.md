---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q118"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 9
question_label: "10.3 Exercise 9"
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

Represent each of these graphs with an adjacency matrix.

a) $K_4$
b) $K_{1,4}$
c) $K_{2,3}$
d) $C_4$
e) $W_4$
f) $Q_3$

## Hint

Label the vertices $1, \dots, n$ and set the entry in row $i$, column $j$ to $1$ exactly when $i$ and $j$ are adjacent. In $W_n$ the hub is joined to every vertex of $C_n$, and in $Q_3$ two vertices are adjacent when their bit strings differ in exactly one position.

## Solution

a) $K_4$:

$$\begin{pmatrix}0&1&1&1\\1&0&1&1\\1&1&0&1\\1&1&1&0\end{pmatrix}$$

b) $K_{1,4}$, with the vertex of degree $4$ listed first:

$$\begin{pmatrix}0&1&1&1&1\\1&0&0&0&0\\1&0&0&0&0\\1&0&0&0&0\\1&0&0&0&0\end{pmatrix}$$

c) $K_{2,3}$:

$$\begin{pmatrix}0&0&1&1&1\\0&0&1&1&1\\1&1&0&0&0\\1&1&0&0&0\\1&1&0&0&0\end{pmatrix}$$

d) $C_4$:

$$\begin{pmatrix}0&1&0&1\\1&0&1&0\\0&1&0&1\\1&0&1&0\end{pmatrix}$$

e) $W_4$, the hub being vertex $5$:

$$\begin{pmatrix}0&1&0&1&1\\1&0&1&0&1\\0&1&0&1&1\\1&0&1&0&1\\1&1&1&1&0\end{pmatrix}$$

f) $Q_3$, with vertices $000,001,010,011,100,101,110,111$ in binary order:

$$\begin{pmatrix}0&1&1&0&1&0&0&0\\1&0&0&1&0&1&0&0\\1&0&0&1&0&0&1&0\\0&1&1&0&0&0&0&1\\1&0&0&0&0&1&1&0\\0&1&0&0&1&0&0&1\\0&0&1&0&1&0&0&1\\0&0&0&1&0&1&1&0\end{pmatrix}$$
