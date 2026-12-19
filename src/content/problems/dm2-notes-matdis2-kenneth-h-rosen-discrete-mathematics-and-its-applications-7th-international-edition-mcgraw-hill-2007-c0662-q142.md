---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q142"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 33
question_label: "10.3 Exercise 33"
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

Find incidence matrices for the graphs in parts (a)–(d) of Exercise 32.

## Hint

Give one column per edge with $1$s in the rows of its two endpoints.

## Solution

a) $K_n$: $n$ rows and $\binom{n}{2}$ columns, one column for each pair $\{i,j\}$, with $1$ in rows $i$ and $j$ and $0$ elsewhere.

b) $C_n$: $n$ rows and $n$ columns, one column for each cycle edge $\{i, i+1\}$ (indices mod $n$). Every column has two $1$s, and every row has exactly two $1$s as well.

c) $W_n$: $n+1$ rows and $2n$ columns: $n$ columns for the cycle edges and $n$ for the spokes from the hub, each column again with exactly two $1$s.

d) $K_{m,n}$: $m+n$ rows and $mn$ columns, one for each pair $\{i,j\}$ with $i$ in the first part and $j$ in the second, with $1$ in rows $i$ and $j$.
