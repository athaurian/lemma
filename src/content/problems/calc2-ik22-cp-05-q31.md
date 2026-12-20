---
id: "calc2-ik22-cp-05-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q31.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang dilingkupi oleh satu putaran penuh dari kurva berikut.

$$r = 4\cos(3\theta)$$

## Hint

For odd $n$ the rose $r = a\cos(n\theta)$ is fully traced once for $0 \le \theta \le \pi$. Use $A = \frac{1}{2}\int r^{2}\,d\theta$ and $\cos^{2}u = \frac{1 + \cos 2u}{2}$.

## Solution

One full turn of the curve is traced as $\theta$ runs from $0$ to $\pi$. Then

$$A = \frac{1}{2}\int_{0}^{\pi} 16\cos^{2}(3\theta)\,d\theta = 8\int_{0}^{\pi} \cos^{2}(3\theta)\,d\theta.$$

With $\cos^{2}(3\theta) = \frac{1 + \cos 6\theta}{2}$,

$$A = 8\left[\frac{\theta}{2} + \frac{\sin 6\theta}{12}\right]_{0}^{\pi} = 8\cdot\frac{\pi}{2} = 4\pi \approx 12.57.$$

The curve is a three-petal rose, so each petal has area $\frac{4\pi}{3}$.
