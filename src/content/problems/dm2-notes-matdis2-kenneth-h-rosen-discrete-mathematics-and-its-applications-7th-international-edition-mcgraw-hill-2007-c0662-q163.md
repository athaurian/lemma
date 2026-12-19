---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q163"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 54
question_label: "10.3 Exercise 54"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q163.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

How many nonisomorphic simple graphs are there with $n$ vertices, when $n$ is

a) $2$?
b) $3$?
c) $4$?

## Hint

Classify by the number of edges, then by structure within each edge count.

## Solution

a) $n = 2$: the empty graph and $K_2$, so $2$ graphs.

b) $n = 3$: with $0, 1, 2, 3$ edges there is $1$ graph each (empty, one edge plus an isolated vertex, $P_3$, $K_3$), so $4$ graphs.

c) $n = 4$: $1$ with $0$ edges, $1$ with $1$ edge, $2$ with $2$ edges ($2K_2$ and $P_3 \cup K_1$), $3$ with $3$ edges ($K_3 \cup K_1$, $P_4$, $K_{1,3}$), $2$ with $4$ edges ($C_4$ and the paw), $1$ with $5$ edges and $1$ with $6$ edges. Total $11$ graphs.
