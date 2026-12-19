---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 18
question_label: "Exercise 18"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q18.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ternary strings of length $n$ that contain two consecutive symbols that are the same.

b) What are the initial conditions?

c) How many ternary strings of length six contain consecutive symbols that are the same?

## Hint

Subtract the alternating strings of Exercise 17 from all $3^n$ ternary strings.

## Solution

a) Let $b_n = 3^n - 3 \cdot 2^{n-1}$ be the number of ternary strings of length $n$ that contain two consecutive equal symbols (Exercise 17 counts the complement). Then
$$b_n = 2b_{n-1} + 3^{n-1} \quad \text{for } n \ge 2.$$

b) $b_1 = 0$.

c) $b_6 = 3^6 - 3 \cdot 2^5 = 729 - 96 = 633$.
