---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 9
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Berapakah $\gcd(91, 287)$?

## Hint

Run the Euclidean algorithm: replace the larger number by its remainder modulo the smaller until the remainder is zero.

## Solution

$$287 = 91 \cdot 3 + 14, \qquad 91 = 14 \cdot 6 + 7, \qquad 14 = 7 \cdot 2 + 0.$$
The last nonzero remainder is $7$, so $\gcd(91, 287) = 7$.
