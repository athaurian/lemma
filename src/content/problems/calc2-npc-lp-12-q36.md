---
id: "calc2-npc-lp-12-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{1}^{2}\int_{0}^{\ln 2} x e^{y}\,dy\,dx$$

## Hint

The inner integral is in $y$ and $x$ is a constant there.

## Solution

The inner integral is in $y$:

$$\int_{0}^{\ln 2} x e^{y}\,dy = x\left[e^{y}\right]_{0}^{\ln 2} = x(2 - 1) = x.$$

Then

$$\int_{1}^{2} x\,dx = \left[\frac{x^{2}}{2}\right]_{1}^{2} = 2 - \frac{1}{2} = \boxed{\frac{3}{2}}.$$
