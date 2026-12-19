---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q022"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 22
question_label: "22"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q022.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

22. Find $a \operatorname{div} m$ and $a \bmod m$ when

a) $a = -111$, $m = 99$.

b) $a = -9999$, $m = 101$.

c) $a = 10299$, $m = 999$.

d) $a = 123456$, $m = 1001$.

## Hint

Use $a = m q + r$ with $0 \le r < m$. The quotient is $\lfloor a/m \rfloor$.

## Solution

a) $-111 = 99 \cdot (-2) + 87$, hence $a \operatorname{div} m = -2$ and $a \bmod m = 87$.

b) $-9999 = 101 \cdot (-99) + 0$, hence $a \operatorname{div} m = -99$ and $a \bmod m = 0$.

c) $10299 = 999 \cdot 10 + 309$, hence $a \operatorname{div} m = 10$ and $a \bmod m = 309$.

d) $123456 = 1001 \cdot 123 + 333$, hence $a \operatorname{div} m = 123$ and $a \bmod m = 333$.
