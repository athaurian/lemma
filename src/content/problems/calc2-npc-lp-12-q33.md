---
id: "calc2-npc-lp-12-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{1}\int_{0}^{3} (4x - y^{2})\,dy\,dx$$

## Hint

Integrate in $y$ first.

## Solution

The inner integral is in $y$:

$$\int_{0}^{3} (4x - y^{2})\,dy = \left[4xy - \frac{y^{3}}{3}\right]_{0}^{3} = 12x - 9.$$

Then

$$\int_{0}^{1} (12x - 9)\,dx = \left[6x^{2} - 9x\right]_{0}^{1} = 6 - 9 = \boxed{-3}.$$

The value is negative because $y^{2} > 4x$ on most of the rectangle.
