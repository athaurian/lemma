---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q078"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 42
question_label: "10.2 Exercise 42"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q078.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether each of these sequences is graphic. For those that are, draw a graph having the given degree sequence.

a) 5, 4, 3, 2, 1, 0
b) 6, 5, 4, 3, 2, 1
c) 2, 2, 2, 2, 2, 2
d) 3, 3, 3, 2, 2, 2
e) 3, 3, 2, 2, 2, 2
f) 1, 1, 1, 1, 1, 1
g) 5, 3, 3, 3, 3, 3
h) 5, 5, 4, 3, 2, 1

## Hint

Apply the handshaking check (even sum) and then Havel–Hakimi: delete the largest degree d and subtract 1 from the next d degrees.

## Solution

a) $5,4,3,2,1,0$: sum $15$ is odd, not graphic.
b) $6,5,4,3,2,1$: sum $21$ is odd, not graphic.
c) $2,2,2,2,2,2$: graphic, the cycle $C_6$.
d) $3,3,3,2,2,2$: sum $15$ is odd, not graphic.
e) $3,3,2,2,2,2$: Havel–Hakimi gives $3,3,2,2,2,2 \to 2,1,1,2,2 \to 2,2,2,1,1 \to 1,1,1,1 \to 1,1 \to$ graphic. Example: edges $\{1,2\},\{1,3\},\{1,4\},\{2,3\},\{2,5\},\{4,6\},\{5,6\}$.
f) $1,1,1,1,1,1$: graphic, three disjoint edges.
g) $5,3,3,3,3,3$: $\to 2,2,2,2,2$ (after deleting 5), which is $C_5$; graphic. Add a vertex adjacent to all five vertices of a $C_5$.
h) $5,5,4,3,2,1$: $\to 4,3,2,1,0$ after deleting 5; then deleting 4 leaves $2,1,0,-1$, not graphic.
