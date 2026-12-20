---
id: "calc2-ik22-cp-05-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Plot titik yang diberikan dalam koordinat polar dan temukan tiga representasi polar tambahan dari titik tersebut, dengan $-2\pi < \theta < 2\pi$.

$$\left( 4, \frac{2\pi}{3} \right)$$

## Hint

A polar point has two families of representations, $(r, \theta + 2k\pi)$ and $(-r, \theta + (2k+1)\pi)$. List the members of both families whose angle lies in $(-2\pi, 2\pi)$.

## Solution

The point lies 4 units from the pole in the direction $\theta = \frac{2\pi}{3}$, in the second quadrant, at Cartesian coordinates $\left(-2, 2\sqrt{3}\right)$. To plot it, rotate the ray $\theta = \frac{2\pi}{3}$ and mark 4 units along it.

Every polar representation of the point is either $(4, \frac{2\pi}{3} + 2k\pi)$ or $(-4, \frac{2\pi}{3} + \pi + 2k\pi)$. Keeping only angles in $(-2\pi, 2\pi)$ leaves exactly three additional ones:

$$\left(4, \frac{2\pi}{3} - 2\pi\right) = \left(4, -\frac{4\pi}{3}\right), \quad \left(-4, \frac{2\pi}{3} + \pi\right) = \left(-4, \frac{5\pi}{3}\right), \quad \left(-4, \frac{2\pi}{3} - \pi\right) = \left(-4, -\frac{\pi}{3}\right).$$

Candidates such as $\left(4, \frac{8\pi}{3}\right)$ or $\left(-4, \frac{11\pi}{3}\right)$ fall outside the required interval.
