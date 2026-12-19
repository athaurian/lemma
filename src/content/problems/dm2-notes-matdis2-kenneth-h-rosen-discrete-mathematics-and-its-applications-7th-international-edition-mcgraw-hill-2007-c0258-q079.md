---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q079"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 32
question_label: "32"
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

32. Show that a positive integer is divisible by 11 if and only if the difference of the sum of its decimal digits in even-numbered positions and the sum of its decimal digits in odd-numbered positions is divisible by 11.

## Hint

Use $10 \equiv -1 \pmod{11}$.

## Solution

Let $n = \sum_i a_i 10^i$. Since $10 \equiv -1 \pmod{11}$, we have $10^i \equiv (-1)^i \pmod{11}$, hence
$$n \equiv \sum_i (-1)^i a_i \pmod{11}.$$
The right side is the sum of the digits in even positions minus the sum of the digits in odd positions (or its negative, depending on the numbering). Therefore $11 \mid n$ exactly when that difference is divisible by 11.
