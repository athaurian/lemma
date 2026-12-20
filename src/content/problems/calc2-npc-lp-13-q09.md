---
id: "calc2-npc-lp-13-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{1}^{4}\int_{0}^{\sqrt{x}} 4y\,dy\,dx$$

## Hint

The inner integral evaluates to $2x$, so the outer integral is elementary.

## Solution

$$\int_{0}^{\sqrt{x}} 4y\,dy = \left[2y^{2}\right]_{0}^{\sqrt{x}} = 2x.$$

Then

$$\int_{1}^{4} 2x\,dx = \left[x^{2}\right]_{1}^{4} = 16 - 1 = 15.$$

$$\boxed{15}$$
