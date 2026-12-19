---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q012"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q012.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. What time does a 24-hour clock read

a) 100 hours after it reads 2:00?

b) 45 hours before it reads 12:00?

c) 168 hours after it reads 19:00?

## Hint

On a 24-hour clock the reading changes by the offset modulo 24.

## Solution

a) $100 \bmod 24 = 4$, and $2 + 4 = 6$: the clock reads 6:00.

b) $45 \bmod 24 = 21$, and $12 - 21 = -9 \equiv 15 \pmod{24}$: the clock reads 15:00.

c) $168 \bmod 24 = 0$: the clock still reads 19:00.
