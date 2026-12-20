---
id: "calc2-npc-lp-14-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{1}\int_{0}^{x}\int_{0}^{x+y} 6z\,dz\,dy\,dx$$

## Hint

The inner integral gives $3(x+y)^{2}$, and the $y$-integral of that is a difference of cubes.

## Solution

Innermost, in $z$:

$$\int_{0}^{x+y} 6z\,dz = \Big[3z^{2}\Big]_{0}^{x+y} = 3(x+y)^{2}.$$

Then

$$\int_{0}^{x}3(x+y)^{2}\,dy = \Big[(x+y)^{3}\Big]_{0}^{x} = (2x)^{3}-x^{3} = 7x^{3},$$

and

$$\int_{0}^{1}7x^{3}\,dx = \frac{7}{4}.$$

$$\boxed{\frac{7}{4}}$$
