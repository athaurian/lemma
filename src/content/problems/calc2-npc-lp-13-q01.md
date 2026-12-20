---
id: "calc2-npc-lp-13-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{2}\int_{0}^{x} 2xy\,dy\,dx$$

## Hint

Integrate first with respect to $y$, treating $x$ as a constant.

## Solution

For fixed $x$,

$$\int_{0}^{x} 2xy\,dy = x\left[y^{2}\right]_{0}^{x} = x\cdot x^{2} = x^{3}.$$

Hence

$$\int_{0}^{2}\int_{0}^{x} 2xy\,dy\,dx = \int_{0}^{2} x^{3}\,dx = \left[\frac{x^{4}}{4}\right]_{0}^{2} = 4.$$

$$\boxed{4}$$
