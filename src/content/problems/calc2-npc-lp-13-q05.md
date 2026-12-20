---
id: "calc2-npc-lp-13-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{0}^{3}\int_{0}^{y} y^{2}e^{xy}\,dx\,dy$$

## Hint

For fixed $y$, $\int e^{xy}\,dx = \frac{e^{xy}}{y}$, so the inner integral simplifies to $y\left(e^{y^{2}} - 1\right)$.

## Solution

$$\int_{0}^{y} y^{2}e^{xy}\,dx = y^{2}\left[\frac{e^{xy}}{y}\right]_{x=0}^{x=y} = y\left(e^{y^{2}} - 1\right).$$

Then

$$\int_{0}^{3}\left(y\,e^{y^{2}} - y\right)dy = \left[\frac{e^{y^{2}}}{2} - \frac{y^{2}}{2}\right]_{0}^{3} = \left(\frac{e^{9}}{2} - \frac{9}{2}\right) - \frac{1}{2} = \frac{e^{9} - 10}{2}.$$

$$\boxed{\frac{e^{9} - 10}{2}}$$
