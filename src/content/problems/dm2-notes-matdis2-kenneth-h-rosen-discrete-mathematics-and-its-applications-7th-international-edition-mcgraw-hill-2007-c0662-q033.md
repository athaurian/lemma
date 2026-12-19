---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q033"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 33
question_label: "10.1 Exercise 33"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 672)"
rubric_files: []
has_diagram: false
---

## Problem

Construct a precedence graph for the following program:

$S_1$: $x := 0$
$S_2$: $x := x + 1$
$S_3$: $y := 2$
$S_4$: $z := y$
$S_5$: $x := x + 2$
$S_6$: $y := x + z$
$S_7$: $z := 4$

## Hint

Add an edge Si → Sj when Sj uses a value that Si writes, or overwrites a variable that Si still needs.

## Solution

Add an edge $S_i \to S_j$ when $S_j$ cannot run before $S_i$:

- $S_1 \to S_2$ ($S_2$ reads the $x$ written by $S_1$), $S_2 \to S_5$ ($S_5$ reads $x$ from $S_2$), $S_5 \to S_6$ ($S_6$ reads $x$ from $S_5$).
- $S_3 \to S_4$ ($S_4$ reads the $y$ written by $S_3$), and $S_3 \to S_6$ ($S_6$ overwrites $y$).
- $S_4 \to S_6$ ($S_6$ reads $z$ from $S_4$), $S_4 \to S_7$ ($S_7$ overwrites $z$), and $S_6 \to S_7$ ($S_7$ overwrites $z$ after $S_6$ reads it).

The vertex set is $\{S_1,\dots,S_7\}$ and the edge set is the seven edges listed above.
