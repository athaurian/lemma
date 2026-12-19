---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 15
question_label: "Exercise 15"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q15.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ternary strings of length $n$ that do not contain two consecutive 0s or two consecutive 1s.

b) What are the initial conditions?

c) How many ternary strings of length six do not contain two consecutive 0s or two consecutive 1s?

## Hint

Track the strings ending in 0 or 1 separately from those ending in 2.

## Solution

a) Let $a_n$ be the number of ternary strings of length $n$ avoiding 00 and 11. Split on the final symbol:

- ending in 2: any valid string of length $n - 1$ followed by 2, giving $a_{n-1}$.
- ending in 0 or 1: the previous symbol must be different, and counting those cases gives $a_{n-1} + a_{n-2}$ in total.

Hence
$$a_n = 2a_{n-1} + a_{n-2} \quad \text{for } n \ge 3.$$

b) $a_1 = 3$ and $a_2 = 7$ (all nine strings except 00 and 11).

c) $a_3 = 17$, $a_4 = 41$, $a_5 = 99$, $a_6 = 239$.
