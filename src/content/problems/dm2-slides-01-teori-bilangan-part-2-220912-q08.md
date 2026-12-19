---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 8
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Berapakah $\operatorname{lcm}(120, 500)$?

Berapakah $\operatorname{lcm}(212, 365)$?

## Hint

Use the prime factorizations and keep, for each prime, the largest of the two exponents.

## Solution

$120 = 2^3 \cdot 3 \cdot 5$ and $500 = 2^2 \cdot 5^3$, so
$$\operatorname{lcm}(120, 500) = 2^{\max(3,2)} \cdot 3^{\max(1,0)} \cdot 5^{\max(1,3)} = 2^3 \cdot 3^1 \cdot 5^3 = 3000.$$
$212 = 2^2 \cdot 53$ and $365 = 5 \cdot 73$, so
$$\operatorname{lcm}(212, 365) = 2^2 \cdot 5 \cdot 53 \cdot 73 = 77380.$$
As a check, $212 \cdot 365 = 77380$ and $\gcd(212, 365) = 1$, consistent with $ab = \gcd(a,b) \cdot \operatorname{lcm}(a,b)$.
