---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q173"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q173.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Solve the system of congruences in Exercise 20 using the method of back substitution.

## Hint

Start from $x = 2 + 3k$.

## Solution

Let $x = 2 + 3k$. From $x \equiv 1 \pmod 4$: $2 + 3k \equiv 1$, so $3k \equiv 3$, and since the inverse of 3 modulo 4 is 3, $k \equiv 9 \equiv 1 \pmod 4$. Write $k = 1 + 4t$, so $x = 5 + 12t$.

From $x \equiv 3 \pmod 5$: $5 + 12t \equiv 3$, so $2t \equiv 3 \pmod 5$, and with inverse 3 of 2: $t \equiv 9 \equiv 4 \pmod 5$.

Hence $x = 5 + 12(4 + 5u) = 53 + 60u$, that is, $x \equiv 53 \pmod{60}$, in agreement with Exercise 20.
