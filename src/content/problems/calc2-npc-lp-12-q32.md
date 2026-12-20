---
id: "calc2-npc-lp-12-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{1}^{4}\int_{0}^{2} (x^{2} + y)\,dy\,dx$$

## Hint

The inner integral is in $y$, with $x$ constant.

## Solution

The inner integral is in $y$:

$$\int_{0}^{2} (x^{2} + y)\,dy = \left[x^{2}y + \frac{y^{2}}{2}\right]_{0}^{2} = 2x^{2} + 2.$$

Then

$$\int_{1}^{4} (2x^{2} + 2)\,dx = \left[\frac{2x^{3}}{3} + 2x\right]_{1}^{4} = \left(\frac{128}{3} + 8\right) - \left(\frac{2}{3} + 2\right) = \frac{126}{3} + 6 = 42 + 6 = \boxed{48}.$$
