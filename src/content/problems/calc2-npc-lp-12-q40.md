---
id: "calc2-npc-lp-12-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung nilai integral berulang berikut.

$$\int_{0}^{1}\int_{0}^{1} (x+y)^{3}\,dx\,dy$$

## Hint

Integrate in $x$ first, treating $y$ as a constant.

## Solution

The inner integral is in $x$:

$$\int_{0}^{1} (x+y)^{3}\,dx = \left[\frac{(x+y)^{4}}{4}\right]_{x=0}^{x=1} = \frac{(1+y)^{4} - y^{4}}{4}.$$

Then

$$\int_{0}^{1} \frac{(1+y)^{4} - y^{4}}{4}\,dy = \left[\frac{(1+y)^{5}}{20} - \frac{y^{5}}{20}\right]_{0}^{1} = \frac{(2^{5} - 1) - (1 - 0)}{20} = \frac{31 - 1}{20} = \boxed{\frac{3}{2}}.$$
