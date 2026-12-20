---
id: "calc2-ik22-cp-05-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed instruction repeats 'persamaan polar' although the listed equations are Cartesian. Transcribed verbatim."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah persamaan polar untuk kurva yang direpresentasikan oleh persamaan polar berikut.

$$3x - 6y + 2 = 0$$

## Hint

Substitute $x = r\cos\theta$ and $y = r\sin\theta$, then solve the resulting linear equation for $r$.

## Solution

With $x = r\cos\theta$ and $y = r\sin\theta$:

$$3r\cos\theta - 6r\sin\theta + 2 = 0 \implies r\left(3\cos\theta - 6\sin\theta\right) = -2.$$

Hence

$$r = \frac{-2}{3\cos\theta - 6\sin\theta} = \frac{2}{6\sin\theta - 3\cos\theta}.$$
