---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q074"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 38
question_label: "10.2 Exercise 38"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

What is the degree sequence of the bipartite graph $K_{m,n}$ where $m$ and $n$ are positive integers? Explain your answer.

## Hint

Each of the m vertices in one part is adjacent to all n vertices of the other part.

## Solution

Every vertex in the part of size $m$ has degree $n$, and every vertex in the part of size $n$ has degree $m$. Hence the degree sequence is $n$ repeated $m$ times followed by $m$ repeated $n$ times (in nonincreasing order, the larger of $m,n$ comes first).
