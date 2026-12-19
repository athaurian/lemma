---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q083"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 36
question_label: "36"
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

36. If $m$ is a positive integer less than $2^{n-1}$, how is the one's complement representation of $-m$ obtained from the one's complement of $m$, when bit strings of length $n$ are used?

## Hint

Compare the two bit strings, for example $m = 7$ in six bits.

## Solution

Take the bitwise complement of the $n$-bit one's complement representation of $m$: replace every 0 by 1 and every 1 by 0.

Indeed, $m$ is positive, so its representation has sign bit 0 and magnitude bits equal to the binary expansion of $m$. The representation of $-m$ has sign bit 1 and magnitude bits equal to the complement of the expansion of $m$. Every bit differs, as in $7 = 000111$ and $-7 = 111000$ with $n = 6$.
