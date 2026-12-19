---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q176"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 67
question_label: "10.3 Exercise 67"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Find a pair of nonisomorphic graphs with the same degree sequence (defined in the preamble to Exercise 36 in Section 10.2) such that one graph is bipartite, but the other graph is not bipartite.

## Hint

Look for two 2-regular graphs on six vertices.

## Solution

Take $G = C_6$ and $H = C_3 \cup C_3$. Both are 2-regular on six vertices, so both have degree sequence $2,2,2,2,2,2$. $C_6$ is bipartite (it is an even cycle), while $C_3 \cup C_3$ is not bipartite, since each triangle contains an odd cycle. The two graphs are not isomorphic because being bipartite is an isomorphic invariant.
