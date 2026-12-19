---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 2
question_label: "Slide 5"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Berapa jumlah kemungkinan bit string dengan panjang 8 yang diawali dengan 1 atau diakhiri dengan 00?

## Hint

Inclusion-exclusion: count the strings starting with 1, the strings ending in 00, then subtract their overlap.

## Solution

Let $A$ be the 8-bit strings starting with $1$ and $B$ the 8-bit strings ending in $00$.

- $|A| = 2^7$: the first bit is fixed and the other 7 bits are free.
- $|B| = 2^6$: the last two bits are fixed and the other 6 bits are free.
- $|A \cap B| = 2^5$: the first bit is $1$, the last two are $0$, and 5 bits are free.

By inclusion-exclusion,
$$|A \cup B| = 2^7 + 2^6 - 2^5 = 128 + 64 - 32 = \boxed{160}.$$