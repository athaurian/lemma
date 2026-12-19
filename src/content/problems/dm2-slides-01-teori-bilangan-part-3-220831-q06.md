---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 6
question_label: "Hitung"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Hitung $7^{222} \bmod 11$.

## Hint

$11$ is prime and does not divide $7$, so Fermat's little theorem gives $7^{10} \equiv 1 \pmod{11}$. Reduce the exponent modulo $10$.

## Solution

Since $11$ is prime and $\gcd(7,11)=1$, Fermat's little theorem gives $7^{10} \equiv 1 \pmod{11}$. Write $222 = 22\cdot 10 + 2$. Then
$$7^{222} = (7^{10})^{22}\cdot 7^2 \equiv 1^{22}\cdot 49 \equiv 49 \equiv 5 \pmod{11}.$$
Hence $\boxed{7^{222} \bmod 11 = 5}$.

