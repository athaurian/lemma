---
id: "calc2-ik22-cp-05-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Plot titik yang diberikan dalam koordinat polar dan temukan tiga representasi polar tambahan dari titik tersebut, dengan $-2\pi < \theta < 2\pi$.

$$\left( 5\sqrt{2}, -\frac{11\pi}{6} \right)$$

## Hint

A polar point has two families of representations, $(r, \theta + 2k\pi)$ and $(-r, \theta + (2k+1)\pi)$. List the members of both families whose angle lies in $(-2\pi, 2\pi)$.

## Solution

The point lies $5\sqrt{2}$ units from the pole in the direction $\theta = -\frac{11\pi}{6}$, which is the same direction as $\frac{\pi}{6}$, at Cartesian coordinates $\left(\frac{5\sqrt{6}}{2}, \frac{5\sqrt{2}}{2}\right)$. To plot it, rotate the ray $\theta = -\frac{11\pi}{6}$ (or $\frac{\pi}{6}$) and mark $5\sqrt{2}$ units along it.

Every polar representation is either $(5\sqrt{2}, -\frac{11\pi}{6} + 2k\pi)$ or $(-5\sqrt{2}, -\frac{11\pi}{6} + \pi + 2k\pi)$. Keeping only angles in $(-2\pi, 2\pi)$ leaves exactly three additional ones:

$$\left(5\sqrt{2}, -\frac{11\pi}{6} + 2\pi\right) = \left(5\sqrt{2}, \frac{\pi}{6}\right), \quad \left(-5\sqrt{2}, -\frac{11\pi}{6} + \pi\right) = \left(-5\sqrt{2}, -\frac{5\pi}{6}\right), \quad \left(-5\sqrt{2}, -\frac{5\pi}{6} + 2\pi\right) = \left(-5\sqrt{2}, \frac{7\pi}{6}\right).$$
