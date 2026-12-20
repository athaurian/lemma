---
id: "calc2-ik22-cp-05-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed instruction repeats 'persamaan cartesius' although the listed equations are polar. Transcribed verbatim."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah persamaan cartesius untuk kurva yang direpresentasikan oleh persamaan cartesius berikut.

$$r = 3\cos(2\theta)$$

## Hint

Use $\cos 2\theta = \cos^{2}\theta - \sin^{2}\theta = \frac{x^{2} - y^{2}}{r^{2}}$, then clear denominators.

## Solution

Since $\cos 2\theta = \frac{x^{2} - y^{2}}{r^{2}}$,

$$r = 3\cdot\frac{x^{2} - y^{2}}{r^{2}} \implies r^{3} = 3\left(x^{2} - y^{2}\right).$$

Squaring both sides and using $r^{2} = x^{2} + y^{2}$:

$$\left(x^{2} + y^{2}\right)^{3} = 9\left(x^{2} - y^{2}\right)^{2}.$$
