---
id: "calc2-npc-lp-12-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 34
question_label: "B14"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{2}\int_{0}^{1} (e^{x} + 2y)\,dy\,dx$$

## Hint

The inner integral is in $y$, so $e^{x}$ is a constant there.

## Solution

The inner integral is in $y$:

$$\int_{0}^{1} (e^{x} + 2y)\,dy = \left[e^{x}y + y^{2}\right]_{0}^{1} = e^{x} + 1.$$

Then

$$\int_{0}^{2} (e^{x} + 1)\,dx = \left[e^{x} + x\right]_{0}^{2} = (e^{2} + 2) - 1 = \boxed{e^{2} + 1}.$$
