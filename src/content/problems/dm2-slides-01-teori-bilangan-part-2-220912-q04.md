---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 4
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Berapakah $\gcd(120, 500)$?

Berapakah $\gcd(212, 365)$?

## Hint

Use the prime factorizations and keep, for each prime, the smallest of the two exponents.

## Solution

$120 = 2^3 \cdot 3 \cdot 5$ and $500 = 2^2 \cdot 5^3$, so
$$\gcd(120, 500) = 2^{\min(3,2)} \cdot 3^{\min(1,0)} \cdot 5^{\min(1,3)} = 2^2 \cdot 3^0 \cdot 5^1 = 20.$$
$212 = 2^2 \cdot 53$ and $365 = 5 \cdot 73$. The two factorizations share no prime, so
$$\gcd(212, 365) = 1.$$
