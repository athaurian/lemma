---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q011"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q011.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

11. What time does a 12-hour clock read

a) 80 hours after it reads 11:00?

b) 40 hours before it reads 12:00?

c) 100 hours after it reads 6:00?

## Hint

On a 12-hour clock only the hour count modulo 12 matters: an offset of $k$ hours moves the reading by $k \bmod 12$.

## Solution

a) $80 \bmod 12 = 8$, and $11 + 8 = 19 \equiv 7$: the clock reads 7:00.

b) $40 \bmod 12 = 4$, and $12 - 4 = 8$: the clock reads 8:00.

c) $100 \bmod 12 = 4$, and $6 + 4 = 10$: the clock reads 10:00.
