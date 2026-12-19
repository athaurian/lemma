---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q084"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 37
question_label: "37"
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

37. How is the one's complement representation of the sum of two integers obtained from the one's complement representations of these integers?

## Hint

Add the bit strings as ordinary binary numbers and watch the carry out of the sign bit.

## Solution

Add the two $n$-bit strings as binary integers. If a carry leaves the leftmost (sign) bit, add it back into the least significant bit (end-around carry) and repeat if another carry appears. The resulting $n$-bit string is the one's complement representation of the sum.

The end-around carry is needed because in one's complement the sign bit has weight $-(2^{n-1} - 1)$ instead of $-2^{n-1}$. A carry out of the sign position therefore has value $2^n$, which modulo $2^n - 1$ equals 1, hence it is added back as a 1 in the units position.
