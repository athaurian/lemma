---
id: "calc2-npc-lp-13-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{-1}^{1}\int_{0}^{2x+1}(x+y)\,dy\,dx$$

## Hint

The inner integral is a polynomial in $x$ after evaluating at $y = 2x+1$ and $y = 0$.

## Solution

For fixed $x$,

$$\int_{0}^{2x+1}(x+y)\,dy = \left[xy + \frac{y^{2}}{2}\right]_{0}^{2x+1} = x(2x+1) + \frac{(2x+1)^{2}}{2}.$$

Expanding,

$$2x^{2} + x + 2x^{2} + 2x + \frac{1}{2} = 4x^{2} + 3x + \frac{1}{2}.$$

Then

$$\int_{-1}^{1}\left(4x^{2} + 3x + \frac{1}{2}\right)dx = \left[\frac{4x^{3}}{3} + \frac{3x^{2}}{2} + \frac{x}{2}\right]_{-1}^{1} = \frac{8}{3} + 0 + 1 = \frac{11}{3}.$$

$$\boxed{\frac{11}{3}}$$
