---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q141"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 32
question_label: "10.3 Exercise 32"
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
has_diagram: false
---

## Problem

Find an adjacency matrix for each of these graphs.

a) $K_n$
b) $C_n$
c) $W_n$
d) $K_{m,n}$
e) $Q_n$

## Hint

Label the vertices suitably and describe the entries by a rule. For $W_n$ remember that it is $C_n$ together with a hub joined to all $n$ cycle vertices.

## Solution

a) $K_n$, vertices $1, \dots, n$: the $n \times n$ matrix with $0$ on the diagonal and $1$ everywhere else.

b) $C_n$, vertices $1, \dots, n$ around the cycle: $a_{ij} = 1$ when $j \equiv i+1$ or $j \equiv i-1 \pmod n$, and $a_{ij} = 0$ otherwise.

c) $W_n$, cycle vertices $1, \dots, n$ and hub $n+1$:

$$\begin{pmatrix} & & A(C_n) & & 1 \\ & & & & \vdots \\ & & & & 1 \\ 1 & \cdots & 1 & 1 & 0 \end{pmatrix}$$

The upper left block is the adjacency matrix of $C_n$. The hub $n+1$ is adjacent to every cycle vertex, and it has no loop.

d) $K_{m,n}$, with the $m$ vertices of one part first and the $n$ vertices of the other part last:

$$\begin{pmatrix} 0 & J \\ J^{T} & 0 \end{pmatrix}$$

where $J$ is the $m \times n$ matrix of all ones.

e) $Q_n$: the $2^n \times 2^n$ matrix whose rows and columns are indexed by the bit strings of length $n$, with $a_{ij} = 1$ exactly when the two strings differ in one bit position.
