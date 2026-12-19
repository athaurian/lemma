---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q215"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 65
question_label: "65"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q215.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

65. Find all solutions of the congruence $x^2 \equiv 29 \pmod{35}$. [Hint: Find the solutions of this congruence modulo 5 and modulo 7, and then use the Chinese remainder theorem.]

## Hint

$29 \equiv 4 \pmod 5$ and $29 \equiv 1 \pmod 7$.

## Solution

Modulo 5: $x^2 \equiv 29 \equiv 4$, hence $x \equiv 2$ or $x \equiv 3 \pmod 5$.

Modulo 7: $x^2 \equiv 29 \equiv 1$, hence $x \equiv 1$ or $x \equiv 6 \pmod 7$.

The four combinations give, by the Chinese remainder theorem, the four solutions modulo 35:
$$x \equiv 8,\ 13,\ 22,\ 27 \pmod{35}.$$
For example $8 \equiv 3 \pmod 5$ and $8 \equiv 1 \pmod 7$, and $8^2 = 64 \equiv 29 \pmod{35}$.
