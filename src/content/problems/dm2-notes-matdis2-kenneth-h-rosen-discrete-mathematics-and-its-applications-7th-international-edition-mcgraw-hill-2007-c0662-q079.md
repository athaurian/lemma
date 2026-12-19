---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q079"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 43
question_label: "10.2 Exercise 43"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q079.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether each of these sequences is graphic. For those that are, draw a graph having the given degree sequence.

a) 3, 3, 3, 3, 2
b) 5, 4, 3, 2, 1
c) 4, 4, 3, 2, 1
d) 4, 4, 3, 3, 3
e) 3, 2, 2, 1, 0
f) 1, 1, 1, 1, 1

## Hint

Odd sums are immediately non-graphic; otherwise run Havel–Hakimi.

## Solution

a) $3,3,3,3,2$: $\to 2,2,2,2$ after deleting 3, which is $C_4$; graphic.
b) $5,4,3,2,1$: sum $15$ is odd, not graphic.
c) $4,4,3,2,1$: $\to 3,2,1,0$ after deleting 4, then $\to 1,0,-1$, not graphic.
d) $4,4,3,3,3$: sum $17$ is odd, not graphic.
e) $3,2,2,1,0$: $\to 1,1,0,0$ after deleting 3, then $\to 0,0,0$; graphic, for example with edges $\{1,2\},\{1,3\},\{1,4\},\{2,3\}$.
f) $1,1,1,1,1$: sum $5$ is odd, not graphic.
