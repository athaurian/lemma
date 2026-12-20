---
id: "calc2-ik22-cp-05-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q10.py"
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

$$r = \frac{2}{1 + \sin(\theta)}$$

## Hint

Multiply both sides by $1 + \sin\theta$, then use $r\sin\theta = y$ and $r^{2} = x^{2} + y^{2}$.

## Solution

Multiply by $1 + \sin\theta$:

$$r(1 + \sin\theta) = 2 \implies r + y = 2 \implies r = 2 - y.$$

Square both sides and use $r^{2} = x^{2} + y^{2}$:

$$x^{2} + y^{2} = (2 - y)^{2} = 4 - 4y + y^{2} \implies x^{2} = 4 - 4y.$$

Equivalently $y = 1 - \frac{x^{2}}{4}$, a parabola opening downward with vertex at $(0, 1)$.
