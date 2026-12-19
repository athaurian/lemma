---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 14
question_label: "Exercise 14"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q14.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ternary strings of length $n$ that contain two consecutive 0s.

b) What are the initial conditions?

c) How many ternary strings of length six contain two consecutive 0s?

## Hint

There are $3^n$ ternary strings of length $n$. Subtract those with no two consecutive 0s from Exercise 13.

## Solution

a) Let $b_n$ be the number of ternary strings of length $n$ containing 00 and let $a_n$ be the number with no 00, so $a_n = 2a_{n-1} + 2a_{n-2}$ with $a_1 = 3$, $a_2 = 8$ (Exercise 13). Since $b_n = 3^n - a_n$,
$$b_n = 2b_{n-1} + 2b_{n-2} + 3^{n-2} \quad \text{for } n \ge 3.$$

b) $b_1 = 0$ and $b_2 = 1$ (the string 00).

c) $b_6 = 3^6 - 448 = 729 - 448 = 281$.
