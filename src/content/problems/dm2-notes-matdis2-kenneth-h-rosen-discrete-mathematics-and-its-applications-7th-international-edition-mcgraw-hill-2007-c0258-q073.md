---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q073"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q073.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. Use Algorithm 5 to find $11^{644} \bmod 645$.

## Hint

Use $644 = (1010000100)_2$ and repeated squaring modulo 645.

## Solution

The successive squares of 11 modulo 645 are
$$11,\ 121,\ 451,\ 226,\ 121,\ 451,\ 226,\ \ldots$$
The set bits of 644 are $i = 2, 7, 9$, hence
$$11^{644} \equiv 451 \cdot 121 \cdot 226 \equiv 1 \pmod{645}.$$
