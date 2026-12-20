---
id: "calc2-npc-lp-14-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{1}\int_{0}^{2x}\int_{0}^{x+y} 3z\,dz\,dy\,dx$$

## Hint

This is the same shape as A1 with a different constant and a different outer $y$-limit.

## Solution

Innermost, in $z$:

$$\int_{0}^{x+y}3z\,dz = \frac{3}{2}(x+y)^{2}.$$

Then

$$\int_{0}^{2x}\frac{3}{2}(x+y)^{2}\,dy = \frac{1}{2}\Big[(x+y)^{3}\Big]_{0}^{2x} = \frac{(3x)^{3}-x^{3}}{2} = 13x^{3},$$

and

$$\int_{0}^{1}13x^{3}\,dx = \frac{13}{4}.$$

$$\boxed{\frac{13}{4}}$$
