---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q032"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q032.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Find each of these values.

a) $(19^2 \bmod 41) \bmod 9$

b) $(32^3 \bmod 13)^2 \bmod 11$

c) $(7^3 \bmod 23)^2 \bmod 31$

d) $(21^2 \bmod 15)^3 \bmod 22$

## Hint

Work from the innermost modulus outward, reducing at every step.

## Solution

a) $19^2 = 361 = 41 \cdot 8 + 33$, hence $19^2 \bmod 41 = 33$ and $33 \bmod 9 = 6$.

b) $32^3 = 32768 = 13 \cdot 2520 + 8$, hence $8^2 = 64 \equiv 9 \pmod{11}$.

c) $7^3 = 343 = 23 \cdot 14 + 21$, hence $21^2 = 441 = 31 \cdot 14 + 7$.

d) $21^2 = 441 \equiv 6 \pmod{15}$, hence $6^3 = 216 \equiv 18 \pmod{22}$.
