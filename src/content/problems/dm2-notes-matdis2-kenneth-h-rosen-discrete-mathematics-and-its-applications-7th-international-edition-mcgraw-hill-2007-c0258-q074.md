---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q074"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q074.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

27. Use Algorithm 5 to find $3^{2003} \bmod 99$.

## Hint

Write $2003 = (11111010011)_2$ and square modulo 99.

## Solution

The successive squares of 3 modulo 99 are
$$3,\ 9,\ 81,\ 27,\ 36,\ 9,\ 81,\ 27,\ 36,\ 9,\ 81,$$
for $i = 0, 1, \ldots, 10$. The exponent $2003 = (11111010011)_2$ has set bits at $i = 0, 1, 4, 6, 7, 8, 9, 10$, hence
$$3^{2003} \equiv 3 \cdot 9 \cdot 36 \cdot 81 \cdot 27 \cdot 36 \cdot 9 \cdot 81 \equiv 27 \pmod{99}.$$
