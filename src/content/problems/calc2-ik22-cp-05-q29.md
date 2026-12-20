---
id: "calc2-ik22-cp-05-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q29.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source figure is a schematic print of the swept region. The shaded region is taken to be one full turn of r = theta, which is what the figure shows."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas dari daerah yang diarsir berikut.

$$r = \theta$$

![The region swept by the spiral r = theta for one full turn](/diagrams/calc2-ik22-cp-05-q29-fig1.svg)

## Hint

The shaded region is swept by the radius vector as $\theta$ runs from $0$ to $2\pi$, so use $A = \frac{1}{2}\int_{\alpha}^{\beta} r^{2}\,d\theta$.

## Solution

The spiral $r = \theta$ and the positive $x$-axis bound the region, which is traced once as $\theta$ goes from $0$ to $2\pi$. Its area is

$$A = \frac{1}{2}\int_{0}^{2\pi} \theta^{2}\,d\theta = \frac{1}{2}\left[\frac{\theta^{3}}{3}\right]_{0}^{2\pi} = \frac{1}{2}\cdot\frac{8\pi^{3}}{3} = \frac{4\pi^{3}}{3} \approx 41.34.$$
