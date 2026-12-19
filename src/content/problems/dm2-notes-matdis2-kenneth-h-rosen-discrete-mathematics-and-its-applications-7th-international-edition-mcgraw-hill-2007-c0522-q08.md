---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 8
question_label: "Exercise 8"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of bit strings of length $n$ that contain three consecutive 0s.

b) What are the initial conditions?

c) How many bit strings of length seven contain three consecutive 0s?

## Hint

Count the complement: bit strings with no three consecutive 0s satisfy a tribonacci-type recurrence.

## Solution

a) Let $b_n$ be the number of bit strings of length $n$ with no three consecutive 0s. Such a string ends in 1, 10, or 100, so
$$b_n = b_{n-1} + b_{n-2} + b_{n-3} \quad \text{for } n \ge 4,$$
with $b_1 = 2$, $b_2 = 4$, $b_3 = 7$. Since $2^n$ bit strings have length $n$, the number containing 000 is $a_n = 2^n - b_n$, and
$$a_n = a_{n-1} + a_{n-2} + a_{n-3} + 2^{n-3} \quad \text{for } n \ge 4.$$

b) $a_1 = 0$, $a_2 = 0$, $a_3 = 1$ (the string 000).

c) $b_4 = 13$, $b_5 = 24$, $b_6 = 44$, $b_7 = 81$, so $a_7 = 2^7 - 81 = 47$.
