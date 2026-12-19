---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q27"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 27
question_label: "Exercise 27"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q27.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ways to lay out a walkway with slate tiles if the tiles are red, green, or gray, so that no two red tiles are adjacent and tiles of the same color are considered indistinguishable.

b) What are the initial conditions for the recurrence relation in part (a)?

c) How many ways are there to lay out a path of seven tiles as described in part (a)?

## Hint

If the last tile is red, the tile before it is green or gray.

## Solution

a) Let $a_n$ be the number of valid colorings of a path of $n$ tiles. If the last tile is green or gray, the first $n - 1$ tiles form any valid coloring: $2a_{n-1}$ ways. If the last tile is red, the $(n-1)$-st tile is green or gray (or there is no previous tile), which corresponds to a valid coloring of $n - 2$ tiles with green or gray appended: $2a_{n-2}$ ways. Hence
$$a_n = 2a_{n-1} + 2a_{n-2} \quad \text{for } n \ge 3.$$

b) $a_1 = 3$ and $a_2 = 8$ (all nine colorings except RR).

c) $a_3 = 22$, $a_4 = 60$, $a_5 = 164$, $a_6 = 448$, $a_7 = 1224$.
