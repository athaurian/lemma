---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q181"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 72
question_label: "10.3 Exercise 72"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the function $f$ from $V_1$ to $V_2$ is an isomorphism of the graphs $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$. Show that it is possible to verify this fact in time polynomial in terms of the number of vertices of the graph, in terms of the number of comparisons needed.

## Hint

Check that $f$ is a bijection, then compare adjacency for every pair of vertices.

## Solution

Let $n = |V_1| = |V_2|$.

1. Check that $f$ is a bijection: verify that $f(v) \neq f(w)$ for every pair $v \neq w$ of vertices of $V_1$, which takes $O(n^{2})$ comparisons.
2. Store the adjacency relations as matrices $A_1$ and $A_2$ (or as sets), which takes $O(n^{2})$ work.
3. For every ordered pair $(v,w) \in V_1 \times V_1$, compare the entry $A_1[v][w]$ with $A_2[f(v)][f(w)]$. This is $O(n^{2})$ comparisons, and $f$ is an isomorphism exactly when all of them agree.

All steps need $O(n^{2})$ comparisons, which is polynomial in $n$.
