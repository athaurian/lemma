---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q054"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 18
question_label: "10.2 Exercise 18"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 686)"
rubric_files: []
has_diagram: false
---

## Problem

Show that in a simple graph with at least two vertices there must be two vertices that have the same degree.

## Hint

The possible degrees are 0,1,...,n−1, but a vertex of degree 0 and a vertex of degree n−1 cannot coexist.

## Solution

Let $G$ have $n \ge 2$ vertices. Every degree lies in $\{0,1,\dots,n-1\}$, a set of $n$ values. If the degrees were all distinct they would have to be exactly $0,1,\dots,n-1$. But a vertex of degree $n-1$ is adjacent to every other vertex, so no vertex can have degree $0$. Hence at most $n-1$ different degrees occur among the $n$ vertices, and by the pigeonhole principle two vertices share a degree.
