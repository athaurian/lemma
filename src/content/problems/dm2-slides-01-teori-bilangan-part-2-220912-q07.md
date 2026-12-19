---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 7
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Berapakah $\operatorname{lcm}(10, 12)$?

Berapakah $\operatorname{lcm}(24, 36)$?

Berapakah $\operatorname{lcm}(120, 500)$?

## Hint

Factor each number and take the largest exponent of every prime that appears.

## Solution

$10 = 2 \cdot 5$ and $12 = 2^2 \cdot 3$, so $\operatorname{lcm}(10, 12) = 2^2 \cdot 3 \cdot 5 = 60$.

$24 = 2^3 \cdot 3$ and $36 = 2^2 \cdot 3^2$, so $\operatorname{lcm}(24, 36) = 2^3 \cdot 3^2 = 72$.

$120 = 2^3 \cdot 3 \cdot 5$ and $500 = 2^2 \cdot 5^3$, so $\operatorname{lcm}(120, 500) = 2^3 \cdot 3 \cdot 5^3 = 3000$.

The slide prints $60$ and $72$ for the first two questions.
