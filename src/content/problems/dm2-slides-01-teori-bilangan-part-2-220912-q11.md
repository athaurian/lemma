---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 11
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 30)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Nyatakan $\gcd(252, 198)$ sebagai kombinasi linear 252 dan 198!

## Hint

Run the Euclidean algorithm, then work backwards, substituting each remainder into the previous equation.

## Solution

The Euclidean algorithm gives
$$252 = 198 \cdot 1 + 54, \quad 198 = 54 \cdot 3 + 36, \quad 54 = 36 \cdot 1 + 18, \quad 36 = 18 \cdot 2 + 0.$$
Working backwards from $18 = 54 - 36 \cdot 1$:
$$18 = 54 - 36 \cdot 1 = 54 - (198 - 54 \cdot 3) = 54 \cdot 4 - 198 = (252 - 198) \cdot 4 - 198 = 252 \cdot 4 - 198 \cdot 5.$$
Hence $\gcd(252, 198) = 4 \cdot 252 - 5 \cdot 198$, that is $s = 4$ and $t = -5$ in Bézout's identity.
