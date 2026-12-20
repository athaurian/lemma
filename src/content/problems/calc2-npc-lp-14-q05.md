---
id: "calc2-npc-lp-14-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{1}\int_{0}^{x}\int_{0}^{x-y} 12x\,dz\,dy\,dx$$

## Hint

The factor $12x$ is constant in $z$ and $y$, so integrate $dz$ and $dy$ first.

## Solution

The integrand does not depend on $z$:

$$\int_{0}^{x-y}12x\,dz = 12x(x-y).$$

Then

$$\int_{0}^{x}12x(x-y)\,dy = 12x\Big[xy-\frac{y^{2}}{2}\Big]_{0}^{x} = 12x\cdot\frac{x^{2}}{2} = 6x^{3},$$

and

$$\int_{0}^{1}6x^{3}\,dx = \frac{3}{2}.$$

$$\boxed{\frac{3}{2}}$$
