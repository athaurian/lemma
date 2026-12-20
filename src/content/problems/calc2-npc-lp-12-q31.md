---
id: "calc2-npc-lp-12-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{2}\int_{1}^{3} (2x + 3y)\,dx\,dy$$

## Hint

The inner integral is in $x$, with $y$ constant.

## Solution

The inner integral is in $x$:

$$\int_{1}^{3} (2x + 3y)\,dx = \left[x^{2} + 3xy\right]_{x=1}^{x=3} = (9 + 9y) - (1 + 3y) = 8 + 6y.$$

Then

$$\int_{0}^{2} (8 + 6y)\,dy = \left[8y + 3y^{2}\right]_{0}^{2} = 16 + 12 = \boxed{28}.$$
