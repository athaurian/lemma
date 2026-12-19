---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q26"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 47
question_label: "47"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q26.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many nonisomorphic connected simple graphs are there with $n$ vertices when $n$ is

a) 2?

b) 3?

c) 4?

d) 5?

## Hint

Count connected graphs on $n$ labeled vertices and quotient by the $n!$ relabelings, or enumerate by hand. Two vertices give a single edge, and four vertices split into a path, a star, a cycle, and graphs with more edges.

## Solution

a) $n = 2$: the only connected graph is $K_2$, so there is $\boxed{1}$.

b) $n = 3$: $P_3$ and $K_3$, so $\boxed{2}$.

c) $n = 4$: with 3 edges, $P_4$ and $K_{1,3}$. With 4 edges, $C_4$ and the paw ($K_3$ with a pendant edge). With 5 edges, $K_4 - e$. With 6 edges, $K_4$. Total $\boxed{6}$.

d) $n = 5$: grouping by edge count, there are 3 graphs with 4 edges (the trees $P_5$, $K_{1,4}$ and the T-shape), 5 with 5 edges, 5 with 6 edges, 4 with 7 edges, 2 with 8 edges, 1 with 9 edges and 1 with 10 edges ($K_5$). Total $\boxed{21}$.

The script below enumerates all labeled graphs on $n \le 5$ vertices, keeps the connected ones, and counts isomorphism classes with canonical forms under all vertex permutations. It confirms $1, 2, 6, 21$.
