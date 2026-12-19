---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q182"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q182.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Which integers are divisible by 5 but leave a remainder of 1 when divided by 3?

## Hint

Solve $x \equiv 0 \pmod 5$ and $x \equiv 1 \pmod 3$.

## Solution

The conditions are $x \equiv 0 \pmod 5$ and $x \equiv 1 \pmod 3$. Reducing the multiples of 5 modulo 15 leaves $0$, $5$, and $10$, and $10 \equiv 1 \pmod 3$. Hence
$$x \equiv 10 \pmod{15},$$
that is, the integers $15k + 10$.
