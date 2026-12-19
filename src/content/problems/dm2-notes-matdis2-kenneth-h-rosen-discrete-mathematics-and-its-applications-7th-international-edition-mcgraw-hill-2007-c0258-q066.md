---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q066"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. Give a procedure for converting from the octal expansion of an integer to its hexadecimal expansion using binary notation as an intermediate step.

## Hint

Octal to binary is a block translation, and binary to hex is another.

## Solution

Procedure:

1. Replace each octal digit by its three-bit binary block (Exercise 16).
2. Regroup the bit string into blocks of four bits from the right, padding with leading zeros if needed.
3. Replace each four-bit block by its hexadecimal digit (Exercise 13).

For example, $(57)_8 = (101\,111)_2 = (0010\,1111)_2 = (2F)_{16}$.
