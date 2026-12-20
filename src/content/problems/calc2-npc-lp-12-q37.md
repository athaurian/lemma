---
id: "calc2-npc-lp-12-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 37
question_label: "B17"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{3}\int_{-1}^{1} (x^{2} + xy + y^{2})\,dy\,dx$$

## Hint

The $xy$ term is odd in $y$ over a symmetric interval, so it integrates to zero.

## Solution

The inner integral is in $y$:

$$\int_{-1}^{1} (x^{2} + xy + y^{2})\,dy = \left[x^{2}y + \frac{xy^{2}}{2} + \frac{y^{3}}{3}\right]_{-1}^{1}.$$

The odd terms cancel, leaving

$$2x^{2} + \frac{2}{3}.$$

Then

$$\int_{0}^{3} \left(2x^{2} + \frac{2}{3}\right)dx = \left[\frac{2x^{3}}{3} + \frac{2x}{3}\right]_{0}^{3} = 18 + 2 = \boxed{20}.$$
