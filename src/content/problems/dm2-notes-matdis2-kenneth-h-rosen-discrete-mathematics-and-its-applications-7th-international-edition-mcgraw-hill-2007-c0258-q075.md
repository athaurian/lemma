---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q075"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q075.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. Use Algorithm 5 to find $12^{1001} \bmod 101$.

## Hint

Write $1001 = (1111101001)_2$ and square modulo 101.

## Solution

The successive squares of 12 modulo 101 are
$$12,\ 43,\ 31,\ 52,\ 78,\ 24,\ 71,\ 92,\ 81,\ 97,$$
for $i = 0, 1, \ldots, 9$. The exponent $1001 = (1111101001)_2$ has set bits at $i = 0, 3, 5, 6, 7, 8, 9$, hence
$$12^{1001} \equiv 12 \cdot 52 \cdot 24 \cdot 71 \cdot 92 \cdot 81 \cdot 97 \equiv 12 \pmod{101}.$$
