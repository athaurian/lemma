---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q095"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 59
question_label: "10.2 Exercise 59"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

The **complementary graph** $\overline{G}$ of a simple graph $G$ has the same vertices as $G$. Two vertices are adjacent in $\overline{G}$ if and only if they are not adjacent in $G$. Describe each of these graphs.

a) $\overline{K_n}$
b) $\overline{K_{m,n}}$
c) $\overline{C_n}$
d) $\overline{Q_n}$

## Hint

Decide for each pair of vertices whether they are adjacent in the original graph; the complement has the opposite answer.

## Solution

a) $\overline{K_n}$ is the empty graph (edgeless graph) on $n$ vertices, since every pair is already adjacent in $K_n$.

b) $\overline{K_{m,n}}$ is the disjoint union $K_m \cup K_n$: two vertices in the same part are not adjacent in $K_{m,n}$, hence adjacent in the complement, while vertices in different parts lose their edge.

c) $\overline{C_n}$ has an edge between every two vertices that are not consecutive on the cycle: each vertex has degree $n-3$, so it has $n(n-3)/2$ edges. For $n = 5$ it is again $C_5$; for $n = 4$ it is two disjoint edges.

d) $\overline{Q_n}$ has the same vertices (bit strings of length $n$), with an edge between two strings exactly when their Hamming distance is not $1$, that is, at least $2$.
