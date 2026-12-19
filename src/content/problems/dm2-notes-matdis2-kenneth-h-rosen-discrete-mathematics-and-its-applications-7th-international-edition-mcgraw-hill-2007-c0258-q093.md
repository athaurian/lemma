---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q093"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 46
question_label: "46"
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

46. Give a simple algorithm for forming the two's complement representation of an integer from its one's complement representation.

## Hint

The two encodings differ only for negative numbers, by one.

## Solution

If the leading bit is 0 (nonnegative integer), the two's complement representation equals the one's complement representation. If the leading bit is 1 (negative integer), add 1 to the one's complement bit string as an ordinary binary number, discarding the final carry.

Equivalently, scan from the right, keep every bit up to and including the first 1, and flip all bits to its left.

This works because for a negative integer the two's complement value is $2^n - |m| = (2^n - 1 - |m|) + 1$, and the one's complement string is exactly $2^n - 1 - |m|$ in binary.
