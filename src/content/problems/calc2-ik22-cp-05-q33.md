---
id: "calc2-ik22-cp-05-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q33.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang dilingkupi oleh satu putaran penuh dari kurva berikut.

$$r = \sin(4\theta)$$

## Hint

For even $n$ the rose $r = a\sin(n\theta)$ is fully traced for $0 \le \theta \le 2\pi$. Use $A = \frac{1}{2}\int r^{2}\,d\theta$ and $\sin^{2}u = \frac{1 - \cos 2u}{2}$.

## Solution

One full turn of the curve is traced as $\theta$ runs from $0$ to $2\pi$. Then

$$A = \frac{1}{2}\int_{0}^{2\pi} \sin^{2}(4\theta)\,d\theta = \frac{1}{2}\int_{0}^{2\pi} \frac{1 - \cos 8\theta}{2}\,d\theta = \frac{1}{2}\left[\frac{\theta}{2} - \frac{\sin 8\theta}{16}\right]_{0}^{2\pi} = \frac{1}{2}\cdot\pi = \frac{\pi}{2} \approx 1.57.$$

The curve is an eight-petal rose, so each petal has area $\frac{\pi}{16}$.
