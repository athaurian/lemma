---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q062"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

15. Show that the octal expansion of a positive integer can be obtained from its binary expansion by grouping together blocks of three binary digits, adding initial zeros if necessary, and translating each block of three binary digits into a single octal digit.

## Hint

Repeat the argument for hexadecimal with $8 = 2^3$.

## Solution

Write $n = \sum_i b_i 2^i$ and pad to a multiple of 3 bits. With $i = 3j + t$ and $0 \le t \le 2$,
$$n = \sum_j \left( \sum_{t=0}^{2} b_{3j+t} 2^t \right) 8^j.$$
Each inner sum lies between 0 and 7, hence is an octal digit. This is the base-8 expansion of $n$.
