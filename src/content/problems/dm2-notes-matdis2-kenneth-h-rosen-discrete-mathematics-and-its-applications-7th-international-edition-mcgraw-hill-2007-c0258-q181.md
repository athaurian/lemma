---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q181"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q181.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. Which integers leave a remainder of 1 when divided by 2 and also leave a remainder of 1 when divided by 3?

## Hint

Solve $x \equiv 1 \pmod 2$ and $x \equiv 1 \pmod 3$.

## Solution

The conditions are $x \equiv 1 \pmod 2$ and $x \equiv 1 \pmod 3$. Since 2 and 3 are relatively prime, $x \equiv 1 \pmod 6$. Hence the integers are exactly those of the form
$$x = 6k + 1, \quad k \in \mathbb{Z}.$$
