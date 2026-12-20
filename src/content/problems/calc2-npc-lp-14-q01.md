---
id: "calc2-npc-lp-14-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{1}\int_{x}^{2x}\int_{0}^{x+y} 2z\,dz\,dy\,dx$$

## Hint

Integrate from the inside out: first in $z$, then in $y$, then in $x$.

## Solution

The innermost integral is in $z$:

$$\int_{0}^{x+y} 2z\,dz = \Big[z^{2}\Big]_{0}^{x+y} = (x+y)^{2}.$$

Then

$$\int_{x}^{2x}(x+y)^{2}\,dy = \Big[\frac{(x+y)^{3}}{3}\Big]_{x}^{2x} = \frac{(3x)^{3}-(2x)^{3}}{3} = \frac{19x^{3}}{3},$$

and finally

$$\int_{0}^{1}\frac{19x^{3}}{3}\,dx = \frac{19}{3}\cdot\frac{1}{4} = \frac{19}{12}.$$

$$\boxed{\frac{19}{12}}$$
