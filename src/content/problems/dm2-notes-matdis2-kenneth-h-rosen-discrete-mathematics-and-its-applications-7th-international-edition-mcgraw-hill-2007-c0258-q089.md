---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q089"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 42
question_label: "42"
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

42. Answer Exercise 36 for two's complement expansions.

## Hint

Recall how a negative number is encoded: $2^n - |x|$.

## Solution

Complement every bit of the $n$-bit two's complement representation of $m$ and add 1 (discarding any final carry). Equivalently, scan the representation of $m$ from the right, keep bits up to and including the first 1 unchanged, and flip every bit after it.

Indeed, if $m > 0$ has representation $m$, then the representation of $-m$ is $2^n - m = (2^n - 1 - m) + 1$, and $2^n - 1 - m$ is the bitwise complement of $m$.
