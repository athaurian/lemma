---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q160"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 10
question_label: "10"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q160.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 305)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. Solve the congruence $2x \equiv 7 \pmod{17}$ using the inverse of 2 modulo 7 found in part (a) of Exercise 6.

## Hint

The relevant inverse is that of 2 modulo 17, which is 9.

## Solution

The statement says "modulo 7", but the congruence is modulo 17, and part (a) of Exercise 6 gives $9$ as the inverse of 2 modulo 17. Multiplying both sides by 9:
$$x \equiv 9 \cdot 7 = 63 \equiv 12 \pmod{17}.$$
Check: $2 \cdot 12 = 24 \equiv 7 \pmod{17}$.
