---
id: "calc2-npc-lp-13-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 13: Double Integrals over Nonrectangular Regions, Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area"
paper_slug: "calc2-npc-lp-13"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-13-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP13 - Double Integrals over Nonrectangular Regions Double Integrals in Polar Coordinates, Application of Double Integrals, and Surface Area.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A. Evaluasi integral berulang berikut.

$$\int_{1}^{2}\int_{y}^{y^{2}} e^{x/y}\,dx\,dy$$

## Hint

Write $e^{x/y}$ as $e^{(1/y)x}$. The inner antiderivative in $x$ is $y\,e^{x/y}$.

## Solution

For fixed $y > 0$,

$$\int_{y}^{y^{2}} e^{x/y}\,dx = \left[y\,e^{x/y}\right]_{x=y}^{x=y^{2}} = y\left(e^{y} - e\right).$$

Then

$$\int_{1}^{2}\left(y\,e^{y} - e\,y\right)dy = \left[e^{y}(y-1) - \frac{e\,y^{2}}{2}\right]_{1}^{2}.$$

At $y = 2$ this is $e^{2} - 2e$, and at $y = 1$ it is $-\frac{e}{2}$. Therefore

$$e^{2} - 2e + \frac{e}{2} = e^{2} - \frac{3e}{2}.$$

$$\boxed{e^{2} - \frac{3e}{2}}$$
