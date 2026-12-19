---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 13
question_label: "Exercise 13"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q13.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A string that contains only 0s, 1s, and 2s is called a ternary string.

a) Find a recurrence relation for the number of ternary strings of length $n$ that do not contain two consecutive 0s.

b) What are the initial conditions?

c) How many ternary strings of length six do not contain two consecutive 0s?

## Hint

Append 1 or 2 to any valid string, or append 0 only to a valid string that does not end in 0.

## Solution

a) Let $a_n$ be the number of ternary strings of length $n$ with no two consecutive 0s. A valid string ends in 1 or 2 (two choices appended to any valid string of length $n - 1$) or ends in 0 (which requires the preceding symbol to be 1 or 2, i.e. a valid string of length $n - 2$ followed by 10 or 20). Hence
$$a_n = 2a_{n-1} + 2a_{n-2} \quad \text{for } n \ge 3.$$

b) $a_1 = 3$ and $a_2 = 8$ (all nine strings except 00).

c) $a_3 = 22$, $a_4 = 60$, $a_5 = 164$, $a_6 = 448$.
