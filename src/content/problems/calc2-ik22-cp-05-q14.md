---
id: "calc2-ik22-cp-05-q14"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q14.py"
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

$$x^{2} + y^{2} - 6x = 0$$

## Hint

Substitute $x = r\cos\theta$ and $y = r\sin\theta$, then factor out $r$.

## Solution

With $x = r\cos\theta$ and $y = r\sin\theta$:

$$r^{2} - 6r\cos\theta = 0 \implies r\left(r - 6\cos\theta\right) = 0.$$

For points other than the pole, $r = 6\cos\theta$. The pole itself occurs at $\theta = \frac{\pi}{2}$, so the equation $r = 6\cos\theta$ covers the whole curve: a circle of radius 3 centered at $(3, 0)$.
