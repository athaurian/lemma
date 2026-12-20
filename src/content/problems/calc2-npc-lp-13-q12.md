---
id: "calc2-npc-lp-13-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{1}^{3}\int_{0}^{1/r} r\sec^{2}(r\theta)\,d\theta\,dr$$

## Hint

For fixed $r$, $\int r\sec^{2}(r\theta)\,d\theta = \tan(r\theta)$.

## Solution

$$\int_{0}^{1/r} r\sec^{2}(r\theta)\,d\theta = \left[\tan(r\theta)\right]_{0}^{1/r} = \tan 1.$$

The outer integral does not depend on $r$ anymore:

$$\int_{1}^{3}\tan 1\,dr = 2\tan 1.$$

$$\boxed{2\tan 1}$$
