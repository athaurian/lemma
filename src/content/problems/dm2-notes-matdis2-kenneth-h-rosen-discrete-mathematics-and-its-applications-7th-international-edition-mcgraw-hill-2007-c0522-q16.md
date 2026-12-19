---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 16
question_label: "Exercise 16"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ternary strings of length $n$ that contain either two consecutive 0s or two consecutive 1s.

b) What are the initial conditions?

c) How many ternary strings of length six contain two consecutive 0s or two consecutive 1s?

## Hint

Count the complement with Exercise 15.

## Solution

a) Let $b_n$ be the number of ternary strings of length $n$ containing 00 or 11, and let $a_n$ be the number avoiding both, so that $b_n = 3^n - a_n$ with $a_n = 2a_{n-1} + a_{n-2}$ (Exercise 15). Substituting,
$$b_n = 2b_{n-1} + b_{n-2} + 2 \cdot 3^{n-2} \quad \text{for } n \ge 3.$$

b) $b_1 = 0$ and $b_2 = 2$ (the strings 00 and 11).

c) $b_6 = 3^6 - 239 = 729 - 239 = 490$.
