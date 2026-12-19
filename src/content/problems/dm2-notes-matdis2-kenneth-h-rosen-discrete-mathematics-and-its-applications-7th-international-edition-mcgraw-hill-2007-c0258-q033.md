---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q033"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q033.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

33. Find each of these values.

a) $(99^2 \bmod 32)^3 \bmod 15$

b) $(3^4 \bmod 17)^2 \bmod 11$

c) $(19^3 \bmod 23)^2 \bmod 31$

d) $(89^3 \bmod 79)^4 \bmod 26$

## Hint

Reduce at each level, innermost first.

## Solution

a) $99^2 = 9801 = 32 \cdot 306 + 9$, hence $9^3 = 729 \equiv 9 \pmod{15}$.

b) $3^4 = 81 = 17 \cdot 4 + 13$, hence $13^2 = 169 \equiv 4 \pmod{11}$.

c) $19^3 = 6859 = 23 \cdot 298 + 5$, hence $5^2 = 25 \pmod{31}$.

d) $89 \equiv 10 \pmod{79}$, hence $89^3 \equiv 10^3 = 1000 \equiv 52 \pmod{79}$. Since $52 \equiv 0 \pmod{26}$, also $52^4 \equiv 0 \pmod{26}$.
