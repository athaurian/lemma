---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q12"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 12
question_label: "Exercise 12"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q12.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ways to climb $n$ stairs if the person climbing the stairs can take one, two, or three stairs at a time.

b) What are the initial conditions?

c) In many ways can this person climb a flight of eight stairs?

## Hint

The last move is one, two, or three stairs.

## Solution

a) Let $a_n$ be the number of ways to climb $n$ stairs. The final move is one, two, or three stairs, so
$$a_n = a_{n-1} + a_{n-2} + a_{n-3} \quad \text{for } n \ge 4.$$

b) $a_1 = 1$, $a_2 = 2$, $a_3 = 4$ (equivalently $a_0 = 1$).

c) The sequence is 1, 2, 4, 7, 13, 24, 44, 81, so $a_8 = 81$.
