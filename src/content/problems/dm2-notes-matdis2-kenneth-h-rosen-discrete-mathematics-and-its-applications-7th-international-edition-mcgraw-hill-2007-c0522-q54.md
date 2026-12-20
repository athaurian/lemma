---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q54"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 54
question_label: "Exercise 54"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q54.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Algorithm 1 to determine the maximum number of total attendees in the talks in Example 6 if $w_i$, the number of attendees of talk $i$, $i = 1, 2, \ldots, 7$, is

a) 20, 10, 50, 30, 15, 25, 40.

b) 100, 5, 10, 20, 25, 40, 30.

c) 2, 3, 8, 5, 4, 7, 10.

d) 10, 8, 7, 25, 20, 30, 5.

## Hint

Example 6 gives $p(1) = p(2) = p(4) = p(5) = 0$, $p(3) = 1$, $p(6) = 2$, $p(7) = 4$. Apply $T(j) = \max(w_j + T(p(j)), T(j-1))$ with $T(0) = 0$.

## Solution

With $T(0) = 0$ and $T(j) = \max(w_j + T(p(j)), T(j-1))$:

a) $T(0), \ldots, T(7) = 0, 20, 20, 70, 70, 70, 70, 110$, so the maximum is $110$.

b) $T(0), \ldots, T(7) = 0, 100, 100, 110, 110, 110, 140, 140$, so the maximum is $140$.

c) $T(0), \ldots, T(7) = 0, 2, 3, 10, 10, 10, 10, 20$, so the maximum is $20$.

d) $T(0), \ldots, T(7) = 0, 10, 10, 17, 25, 25, 40, 40$, so the maximum is $40$.
