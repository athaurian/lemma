---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q067"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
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

20. Explain how to convert from binary to base 64 expansions and from base 64 expansions to binary expansions and from octal to base 64 expansions and from base 64 expansions to octal expansions.

## Hint

A base-64 digit carries exactly six bits, since $64 = 2^6$. Two octal digits also carry six bits, since $8^2 = 64$.

## Solution

Binary to base 64: group the binary expansion into blocks of six bits from the right, pad the leftmost block with leading zeros, and read each block as a base-64 digit with value $0$ to $63$.

Base 64 to binary: replace each base-64 digit by its six-bit binary block and drop leading zeros of the whole string.

Octal to base 64: translate each octal digit into three bits, then regroup the bit string into six-bit blocks from the right. Equivalently, pair the octal digits from the right: the pair $(a b)_8$ has the six-bit value $8a + b$, which is exactly one base-64 digit, and a leftover leading digit becomes a six-bit block after padding with three leading zeros.

Base 64 to octal: replace each base-64 digit by its six bits, regroup into three-bit blocks from the right, and read each block as an octal digit.
