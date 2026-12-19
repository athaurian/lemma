---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q174"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q174.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. Solve the system of congruences in Exercise 21 using the method of back substitution.

## Hint

Start from $x = 1 + 2k$.

## Solution

Let $x = 1 + 2k$. From $x \equiv 2 \pmod 3$: $1 + 2k \equiv 2$, so $2k \equiv 1$ and $k \equiv 2 \pmod 3$ (inverse of 2 is 2). Write $k = 2 + 3t$, so $x = 5 + 6t$.

From $x \equiv 3 \pmod 5$: $5 + 6t \equiv 3$, so $t \equiv 3 \pmod 5$. Write $t = 3 + 5u$, so $x = 23 + 30u$.

From $x \equiv 4 \pmod{11}$: $23 + 30u \equiv 4$. Then $1 + 8u \equiv 4$, hence $8u \equiv 3$. With inverse 7 of 8 modulo 11, $u \equiv 21 \equiv 10 \pmod{11}$.

Hence $x = 23 + 30(10 + 11v) = 323 + 330v$, that is, $x \equiv 323 \pmod{330}$, in agreement with Exercise 21.
