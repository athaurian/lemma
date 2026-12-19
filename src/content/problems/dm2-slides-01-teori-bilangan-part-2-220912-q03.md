---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 3
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Berapakah $\gcd(24, 36)$?

Berapakah $\gcd(17, 25)$?

Berapakah $\gcd(120, 500)$?

## Hint

Factor each number into primes and take the smallest exponent of every prime that appears in both.

## Solution

$24 = 2^3 \cdot 3$ and $36 = 2^2 \cdot 3^2$, so
$$\gcd(24, 36) = 2^2 \cdot 3 = 12.$$
$17$ is prime and $25 = 5^2$ shares no prime factor with it, so
$$\gcd(17, 25) = 1.$$
$120 = 2^3 \cdot 3 \cdot 5$ and $500 = 2^2 \cdot 5^3$, so
$$\gcd(120, 500) = 2^2 \cdot 5 = 20.$$
The slide prints $12$ and $1$ for the first two questions and leaves the third open. Page 13 answers it.
