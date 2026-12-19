---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q080"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Show that a positive integer is divisible by 3 if and only if the difference of the sum of its binary digits in even-numbered positions and the sum of its binary digits in odd-numbered positions is divisible by 3.

## Hint

Use $2 \equiv -1 \pmod 3$.

## Solution

Let $n = \sum_i b_i 2^i$ be the binary expansion. Since $2 \equiv -1 \pmod 3$, we have $2^i \equiv (-1)^i \pmod 3$, hence
$$n \equiv \sum_i (-1)^i b_i \pmod 3.$$
The right side is the sum of the bits in even positions minus the sum of the bits in odd positions. Therefore $3 \mid n$ exactly when that difference is divisible by 3.
