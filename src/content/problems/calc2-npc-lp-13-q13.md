---
id: "calc2-npc-lp-13-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{1}\int_{x}^{3x} x^{3}y\,dy\,dx$$

## Hint

The inner integral is $x^{3}\cdot\frac{(3x)^{2} - x^{2}}{2}$.

## Solution

$$\int_{x}^{3x} x^{3}y\,dy = x^{3}\left[\frac{y^{2}}{2}\right]_{x}^{3x} = x^{3}\cdot\frac{9x^{2} - x^{2}}{2} = 4x^{5}.$$

Then

$$\int_{0}^{1} 4x^{5}\,dx = \left[\frac{2x^{6}}{3}\right]_{0}^{1} = \frac{2}{3}.$$

$$\boxed{\frac{2}{3}}$$
