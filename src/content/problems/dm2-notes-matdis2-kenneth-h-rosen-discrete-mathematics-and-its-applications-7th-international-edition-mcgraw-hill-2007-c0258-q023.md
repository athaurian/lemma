---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q023"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q023.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Find $a \operatorname{div} m$ and $a \bmod m$ when

a) $a = 228$, $m = 119$.

b) $a = 9009$, $m = 223$.

c) $a = -10101$, $m = 333$.

d) $a = -765432$, $m = 38271$.

## Hint

Write $a = m q + r$ with $0 \le r < m$. For negative $a$, the quotient is the floor, not the truncation.

## Solution

a) $228 = 119 \cdot 1 + 109$, hence $a \operatorname{div} m = 1$ and $a \bmod m = 109$.

b) $9009 = 223 \cdot 40 + 89$, hence $a \operatorname{div} m = 40$ and $a \bmod m = 89$.

c) $-10101 = 333 \cdot (-31) + 222$, hence $a \operatorname{div} m = -31$ and $a \bmod m = 222$.

d) $-765432 = 38271 \cdot (-21) + 38259$, hence $a \operatorname{div} m = -21$ and $a \bmod m = 38259$.
