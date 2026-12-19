---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q89"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 44
question_label: "44"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For which values of $n$ do the graphs in Exercise 26 have a Hamilton circuit?

## Hint

A Hamilton circuit visits every vertex; check each family separately, remembering $K_3$, $W_n$ and $Q_2 = C_4$.

## Solution

a) $K_n$: a Hamilton circuit exists for $n \ge 3$ (any cyclic ordering of the vertices).

b) $C_n$: the cycle itself is a Hamilton circuit for $n \ge 3$.

c) $W_n$: for $n \ge 3$, go around the rim but cut one rim edge and insert the hub: $\text{hub}, v_1, v_2, \ldots, v_n, \text{hub}$ is a Hamilton circuit.

d) $Q_n$: for $n = 1$, $Q_1 = K_2$ has no Hamilton circuit. For $n \ge 2$ a Gray code gives one (Exercise 49), with $Q_2 = C_4$ as the base case. So exactly $n \ge 2$.
