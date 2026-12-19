---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 10
question_label: "Exercise 10"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of bit strings of length $n$ that contain the string 01.

b) What are the initial conditions?

c) How many bit strings of length seven contain the string 01?

## Hint

A bit string that avoids 01 must consist of some 1s followed by some 0s.

## Solution

a) A string avoids 01 exactly when it has the form $1^j0^{n-j}$, so there are $n + 1$ strings of length $n$ avoiding 01. Hence the number containing 01 is $a_n = 2^n - n - 1$, which satisfies
$$a_n = a_{n-1} + 2^{n-1} - 1 \quad \text{for } n \ge 1.$$

b) $a_0 = 0$ (or $a_1 = 0$).

c) $a_7 = 2^7 - 7 - 1 = 120$.
