---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 2
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-1-220831-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Berapakah hasil bagi dan sisa hasil bagi bilangan bulat $212$ dibagi $20$?

Berapakah hasil bagi dan sisanya: $-21$ dibagi $4$?

## Hint

Write $a = dq + r$ with $0 \le r < d$. The remainder must be nonnegative even when $a$ is negative.

## Solution

For $212$ divided by $20$: $212 = 20 \cdot 10 + 12$ with $0 \le 12 < 20$, so
$$212 \operatorname{div} 20 = 10, \qquad 212 \bmod 20 = 12.$$

For $-21$ divided by $4$: we need $0 \le r < 4$, and $-21 = 4 \cdot (-6) + 3$, so
$$-21 \operatorname{div} 4 = -6, \qquad -21 \bmod 4 = 3.$$
A quotient of $-5$ would leave remainder $-1$, which is not allowed.