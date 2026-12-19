---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 11
question_label: "Exercise 11"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ways to climb $n$ stairs if the person climbing the stairs can take one stair or two stairs at a time.

b) What are the initial conditions?

c) In how many ways can this person climb a flight of eight stairs?

## Hint

The last step is either one stair or two stairs.

## Solution

a) Let $a_n$ be the number of ways to climb $n$ stairs. The final move is either one stair (leaving $n - 1$ stairs) or two stairs (leaving $n - 2$ stairs), so
$$a_n = a_{n-1} + a_{n-2} \quad \text{for } n \ge 3.$$

b) $a_1 = 1$ and $a_2 = 2$.

c) The sequence is 1, 2, 3, 5, 8, 13, 21, 34, so $a_8 = 34$.
