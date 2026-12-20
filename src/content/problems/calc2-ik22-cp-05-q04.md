---
id: "calc2-ik22-cp-05-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Plot titik yang diberikan dalam koordinat polar dan temukan tiga representasi polar tambahan dari titik tersebut, dengan $-2\pi < \theta < 2\pi$.

$$\left( 1, \frac{7\pi}{4} \right)$$

## Hint

A polar point has two families of representations, $(r, \theta + 2k\pi)$ and $(-r, \theta + (2k+1)\pi)$. List the members of both families whose angle lies in $(-2\pi, 2\pi)$.

## Solution

The point lies 1 unit from the pole in the direction $\theta = \frac{7\pi}{4}$, in the fourth quadrant, at Cartesian coordinates $\left(\frac{\sqrt{2}}{2}, -\frac{\sqrt{2}}{2}\right)$. To plot it, rotate the ray $\theta = \frac{7\pi}{4}$ and mark 1 unit along it.

Every polar representation is either $(1, \frac{7\pi}{4} + 2k\pi)$ or $(-1, \frac{7\pi}{4} + \pi + 2k\pi)$. Keeping only angles in $(-2\pi, 2\pi)$ leaves exactly three additional ones:

$$\left(1, \frac{7\pi}{4} - 2\pi\right) = \left(1, -\frac{\pi}{4}\right), \quad \left(-1, \frac{7\pi}{4} - \pi\right) = \left(-1, \frac{3\pi}{4}\right), \quad \left(-1, \frac{3\pi}{4} - 2\pi\right) = \left(-1, -\frac{5\pi}{4}\right).$$
