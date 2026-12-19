---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 9
question_label: "Exercise 9"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of bit strings of length $n$ that do not contain three consecutive 0s.

b) What are the initial conditions?

c) How many bit strings of length seven do not contain three consecutive 0s?

## Hint

Classify by the final run of 0s: the string ends in 1, 10, or 100.

## Solution

a) Let $a_n$ be the number of bit strings of length $n$ with no three consecutive 0s. Every such string ends in exactly one of 1, 10, or 100, and deleting that ending leaves an arbitrary valid string of length $n - 1$, $n - 2$, or $n - 3$. Hence
$$a_n = a_{n-1} + a_{n-2} + a_{n-3} \quad \text{for } n \ge 4.$$

b) $a_1 = 2$, $a_2 = 4$, $a_3 = 7$ (all $2^3$ strings except 000). Equivalently $a_0 = 1$.

c) $a_4 = 13$, $a_5 = 24$, $a_6 = 44$, $a_7 = 81$.
