---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q143"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 42
question_label: "42"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q143.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

42. Use the extended Euclidean algorithm to express $\gcd(252, 356)$ as a linear combination of 252 and 356.

## Hint

Follow the divisions $356 = 252 + 104$, $252 = 2 \cdot 104 + 44$, and so on.

## Solution

$356 = 1 \cdot 252 + 104$, $252 = 2 \cdot 104 + 44$, $104 = 2 \cdot 44 + 16$, $44 = 2 \cdot 16 + 12$, $16 = 1 \cdot 12 + 4$, $12 = 3 \cdot 4 + 0$, hence $\gcd(252,356) = 4$ and
$$4 = -24 \cdot 252 + 17 \cdot 356.$$
