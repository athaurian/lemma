---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q37"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 37
question_label: "Exercise 37"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q37.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 34"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q34"
has_diagram: false
has_illegible: false
---

## Problem

Determine $J(100)$, $J(1000)$, and $J(10,000)$ from your formula for $J(n)$.

## Hint

Write each number as a power of 2 plus a remainder.

## Solution

Using $J(n) = 2(n - 2^m) + 1$:

- $100 = 64 + 36$, so $J(100) = 2 \cdot 36 + 1 = 73$.
- $1000 = 512 + 488$, so $J(1000) = 2 \cdot 488 + 1 = 977$.
- $10{,}000 = 8192 + 1808$, so $J(10{,}000) = 2 \cdot 1808 + 1 = 3617$.
