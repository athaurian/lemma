---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q72"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 27
question_label: "27"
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

For which values of $n$ do the graphs in Exercise 26 have an Euler path but no Euler circuit?

## Hint

Exactly two vertices must have odd degree, and the graph must be connected.

## Solution

a) $K_n$: for even $n$ all $n$ vertices have odd degree, so there is an Euler path exactly when $n = 2$ (the single edge $K_2$).

b) $C_n$: always has an Euler circuit, so never.

c) $W_n$: the number of odd vertices is $n$ (rim) plus 1 if $n$ is odd (hub), always at least 3, so never.

d) $Q_n$: for odd $n$ all $2^n$ vertices are odd, so there is an Euler path exactly when $2^n = 2$, that is $n = 1$ ($Q_1 = K_2$).

So only $K_2$ and $Q_1$ (the same graph) qualify.
