---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 7
question_label: "Exercise 7"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 531)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of bit strings of length $n$ that contain a pair of consecutive 0s.

b) What are the initial conditions?

c) How many bit strings of length seven contain two consecutive 0s?

## Hint

Count the complement: bit strings with no two consecutive 0s satisfy a Fibonacci-type recurrence.

## Solution

a) Let $b_n$ be the number of bit strings of length $n$ that do not contain two consecutive 0s. Such a string ends in 1 (any $b_{n-1}$ strings with a 1 appended) or in 10 (any $b_{n-2}$ strings with 10 appended), so $b_n = b_{n-1} + b_{n-2}$. Since there are $2^n$ bit strings of length $n$, the number containing two consecutive 0s is $a_n = 2^n - b_n$, and
$$a_n = a_{n-1} + a_{n-2} + 2^{n-2} \quad \text{for } n \ge 3.$$

b) $a_1 = 0$ and $a_2 = 1$ (the string 00).

c) $b_1 = 2$, $b_2 = 3$, $b_3 = 5$, $b_4 = 8$, $b_5 = 13$, $b_6 = 21$, $b_7 = 34$, so $a_7 = 2^7 - 34 = 94$.
