---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q165"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 56
question_label: "10.3 Exercise 56"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q165.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

How many nonisomorphic simple graphs are there with six vertices and four edges?

## Hint

Classify the graphs by their component structure: a single component or several.

## Solution

Listing one representative for each class of graphs with six vertices and four edges:

- $C_4 \cup 2K_1$
- $P_4 \cup K_2$
- $2P_3$
- $K_3 \cup K_2 \cup K_1$
- $P_5 \cup K_1$
- $K_{1,4} \cup K_1$
- $K_{1,3} \cup K_2$
- the paw ($K_3$ with a pendant edge) $\cup\, 2K_1$
- the tree obtained from $K_{1,3}$ by subdividing one edge, $\cup\, K_1$

These nine graphs are pairwise nonisomorphic and every graph with six vertices and four edges is isomorphic to one of them, so there are $9$ such graphs.
