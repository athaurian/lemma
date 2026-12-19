---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q54"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 9
question_label: "9"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 725)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that in addition to the seven bridges of Königsberg (shown in Figure 1) there were two additional bridges, connecting regions $B$ and $C$ and regions $B$ and $D$, respectively. Could someone cross all nine of these bridges exactly once and return to the starting point?

## Hint

Returning to the start requires an Euler circuit, so every vertex of the multigraph must have even degree.

## Solution

The Königsberg multigraph has vertices $A, B, C, D$ (the four regions) with degrees $5, 3, 3, 3$. The two extra bridges add one edge $B C$ and one edge $B D$, giving degrees $5, 5, 4, 4$: $A$ and $B$ still have odd degree.

An Euler circuit needs every vertex of even degree, so no: it is impossible to cross all nine bridges exactly once and return to the starting point. (An Euler path is possible, since exactly two vertices are odd, but it must start at one of $A, B$ and end at the other.)
