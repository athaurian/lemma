---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q082"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q082.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

35. What integer does each of the following one's complement representations of length five represent?

a) 11001

b) 01101

c) 10001

d) 11111

## Hint

Use $m = -a_4(2^4 - 1) + a_3 2^3 + a_2 2^2 + a_1 2 + a_0$.

## Solution

a) $-(15) + 9 = -6$.

b) $13$.

c) $-(15) + 1 = -14$.

d) $-(15) + 15 = 0$ (this is negative zero).

The formula comes from Exercise 39: the sign bit contributes $-(2^4 - 1) = -15$ and the remaining bits contribute their binary value.
