---
id: "calc2-npc-lp-12-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 38
question_label: "B18"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{1}\int_{0}^{2} (3x^{2}y + 2y^{2})\,dx\,dy$$

## Hint

Here the inner integral is in $x$ and $y$ is constant.

## Solution

The inner integral is in $x$:

$$\int_{0}^{2} (3x^{2}y + 2y^{2})\,dx = \left[x^{3}y + 2xy^{2}\right]_{x=0}^{x=2} = 8y + 4y^{2}.$$

Then

$$\int_{0}^{1} (8y + 4y^{2})\,dy = \left[4y^{2} + \frac{4y^{3}}{3}\right]_{0}^{1} = 4 + \frac{4}{3} = \boxed{\frac{16}{3}}.$$
