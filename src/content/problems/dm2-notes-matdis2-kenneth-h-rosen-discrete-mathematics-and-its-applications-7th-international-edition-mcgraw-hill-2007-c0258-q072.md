---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q072"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q072.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. Use Algorithm 5 to find $7^{644} \bmod 645$.

## Hint

Write the exponent in binary, $644 = (1010000100)_2$, and use repeated squaring with reduction modulo 645.

## Solution

Algorithm 5 scans the bits of $644 = (1010000100)_2$ from least significant to most significant, keeping $x = 7^{2^i} \bmod 645$ and multiplying into the result when bit $i$ is 1.

The successive squares are
$$7^1 = 7,\ 7^2 = 49,\ 7^4 = 466,\ 7^8 = 436,\ 7^{16} = 466,\ 7^{32} = 436,\ \ldots$$
with the values alternating $466, 436$ from $i = 2$ onward. The set bits are $i = 2, 7, 9$, hence
$$7^{644} \equiv 466 \cdot 436 \cdot 436 \equiv 436 \pmod{645}.$$
