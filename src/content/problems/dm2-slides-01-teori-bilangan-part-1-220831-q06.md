---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 6
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-1-220831-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Apakah $27 \equiv 3 \pmod 8$?

Apakah $15 \equiv 33 \pmod 3$?

Apakah $24 \equiv 14 \pmod 6$?

## Hint

$a \equiv b \pmod m$ exactly when $m \mid (a - b)$.

## Solution

For $27 \equiv 3 \pmod 8$: yes, because $8 \mid (27 - 3) = 24$.

For $15 \equiv 33 \pmod 3$: yes, because $15 - 33 = -18$ and $3 \mid -18$.

For $24 \equiv 14 \pmod 6$: no, because $24 - 14 = 10$ and $6 \nmid 10$.