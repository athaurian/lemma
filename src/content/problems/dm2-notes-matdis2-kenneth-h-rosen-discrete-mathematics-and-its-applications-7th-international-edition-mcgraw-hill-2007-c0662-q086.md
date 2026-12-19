---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q086"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 50
question_label: "10.2 Exercise 50"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q086.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

How many subgraphs with at least one vertex does $W_3$ have?

## Hint

W_3 is K_4: the hub is joined to all three cycle vertices, and the cycle vertices form a triangle.

## Solution

$W_3$ is the complete graph $K_4$ (a triangle plus a hub joined to all three of its vertices). For each nonempty vertex subset of size $k$ the induced graph is $K_k$ with $\binom{k}{2}$ edges, so there are $2^{\binom{k}{2}}$ subgraphs. Total: $4\cdot 2^0 + 6\cdot 2^1 + 4\cdot 2^3 + 1\cdot 2^6 = 4+12+32+64 = 112$.
