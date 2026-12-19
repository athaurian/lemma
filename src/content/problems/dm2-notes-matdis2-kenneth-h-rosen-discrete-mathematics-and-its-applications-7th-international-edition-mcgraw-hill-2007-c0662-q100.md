---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q100"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 64
question_label: "10.2 Exercise 64"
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

Show that if $G$ is a bipartite simple graph with $v$ vertices and $e$ edges, then $e \le v^2/4$.

## Hint

If the bipartition has parts of sizes a and b, then e ≤ ab and a + b = v.

## Solution

Let the bipartition have parts of sizes $a$ and $b$, with $a+b = v$. Every edge joins a vertex of one part to a vertex of the other, and there are $ab$ possible such pairs, so $e \le ab$. By AM–GM, $ab \le ((a+b)/2)^2 = v^2/4$. Hence $e \le v^2/4$ (attained by $K_{\lfloor v/2\rfloor,\lceil v/2\rceil}$).
