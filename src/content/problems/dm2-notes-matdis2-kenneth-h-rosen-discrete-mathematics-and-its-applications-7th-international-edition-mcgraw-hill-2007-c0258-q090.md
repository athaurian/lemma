---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q090"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Answer Exercise 37 for two's complement expansions.

## Hint

In two's complement the carry out of the sign bit has value $2^n$, which is 0 modulo $2^n$.

## Solution

Add the two $n$-bit strings as binary integers and discard any carry out of the leftmost (sign) bit. No end-around carry is needed: the sign bit has weight $-2^{n-1}$, so a carry out of it represents $2^n \equiv 0 \pmod{2^n}$. The remaining $n$ bits are the two's complement representation of the sum.
