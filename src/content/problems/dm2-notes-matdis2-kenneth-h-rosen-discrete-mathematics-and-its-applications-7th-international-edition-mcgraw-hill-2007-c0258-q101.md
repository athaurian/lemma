---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q101"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 54
question_label: "54"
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

54. Estimate the number of bit operations used to subtract two binary expansions.

## Hint

Count the work per column in the algorithm of Exercise 53.

## Solution

For each of the $n$ bit positions, the algorithm performs a constant number of bit operations, namely the bit reads, the subtraction with borrow, and the borrow update. With at most about five operations per position, the total is at most $5n$, that is, $O(n)$ bit operations. This matches the cost of addition, which is also linear in the number of bits.
