---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Apakah 101 merupakan bilangan prima?

## Hint

A composite number has a prime divisor no larger than its square root, so testing the primes up to $\sqrt{101}$ is enough.

## Solution

Since $\sqrt{101} \approx 10.05$, only the primes $2, 3, 5, 7$ need to be tested.

- $101$ is odd, so $2 \nmid 101$.
- The digit sum $1 + 0 + 1 = 2$ is not divisible by $3$, so $3 \nmid 101$.
- $101$ does not end in $0$ or $5$, so $5 \nmid 101$.
- $101 = 7 \cdot 14 + 3$, so $7 \nmid 101$.

No prime up to $\sqrt{101}$ divides $101$, hence $101$ is prime. The slide states the same conclusion, "Jadi, bilangan 101 seharusnya adalah bilangan prima".
