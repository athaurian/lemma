---
id: "calc2-npc-lp-13-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{2}\int_{-y}^{y} x^{2}y\,dx\,dy$$

## Hint

$x^{2}$ is even in $x$, so the inner integral over $[-y, y]$ is twice the integral over $[0, y]$.

## Solution

$$\int_{-y}^{y} x^{2}y\,dx = y\left[\frac{x^{3}}{3}\right]_{-y}^{y} = y\left(\frac{y^{3}}{3} + \frac{y^{3}}{3}\right) = \frac{2y^{4}}{3}.$$

Then

$$\int_{0}^{2}\frac{2y^{4}}{3}\,dy = \frac{2}{3}\left[\frac{y^{5}}{5}\right]_{0}^{2} = \frac{2}{3}\cdot\frac{32}{5} = \frac{64}{15}.$$

$$\boxed{\frac{64}{15}}$$
