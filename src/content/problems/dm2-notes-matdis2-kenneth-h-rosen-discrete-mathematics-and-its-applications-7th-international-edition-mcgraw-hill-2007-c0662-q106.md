---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q106"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 70
question_label: "10.2 Exercise 70"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if a bipartite graph $G = (V, E)$ is $n$-regular for some positive integer $n$ (see the preamble to Exercise 53) and $(V_1, V_2)$ is a bipartition of $V$, then $|V_1| = |V_2|$. That is, show that the two sets in a bipartition of the vertex set of an $n$-regular graph must contain the same number of vertices.

## Hint

Count the edges from each side: every vertex of V1 has degree n and every vertex of V2 has degree n.

## Solution

Every edge has exactly one endpoint in $V_1$, so counting the edges by their $V_1$ endpoints gives $|E| = \sum_{v \in V_1} \deg(v) = n|V_1|$. Counting by their $V_2$ endpoints gives $|E| = n|V_2|$. Since $n > 0$, $|V_1| = |V_2|$.
