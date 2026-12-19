---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q108"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 72
question_label: "10.2 Exercise 72"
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

In a variant of a mesh network for interconnecting $n = m^2$ processors, processor $P(i, j)$ is connected to the four processors $P((i \pm 1) \bmod m, j)$ and $P(i, (j \pm 1) \bmod m)$, so that connections wrap around the edges of the mesh. Draw this variant of the mesh network for 16 processors.

## Hint

For 16 = 4² draw a 4 × 4 grid and add the wrap-around edges: row and column ends are joined into cycles.

## Solution

Take $m = 4$ and place $P(i,j)$ ($0 \le i,j \le 3$) at the grid position $(i,j)$. Besides the ordinary grid edges $P(i,j)$–$P(i \pm 1, j)$ and $P(i,j)$–$P(i, j \pm 1)$ (when in range), add the wrap-around edges joining row $j$ into a 4-cycle (connect $P(0,j)$ to $P(3,j)$ for every $j$) and each column into a 4-cycle (connect $P(i,0)$ to $P(i,3)$). The result is the $4 \times 4$ torus: 16 vertices, every vertex of degree 4, and $16 \cdot 4/2 = 32$ edges.
