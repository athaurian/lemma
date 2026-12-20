---
id: "calc2-ik22-cp-05-q30"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q30.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas dari daerah yang diarsir berikut.

$$r = 4 + 3\sin(\theta)$$

![Right half of the limaçon r = 4 + 3 sin(theta)](/diagrams/calc2-ik22-cp-05-q30-fig1.svg)

## Hint

The shaded part is the half of the limaçon on the right of the vertical axis, that is $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$. Use $A = \frac{1}{2}\int_{\alpha}^{\beta} r^{2}\,d\theta$.

## Solution

The shaded region is traced for $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$, so

$$A = \frac{1}{2}\int_{-\pi/2}^{\pi/2} \left(4 + 3\sin\theta\right)^{2} d\theta = \frac{1}{2}\int_{-\pi/2}^{\pi/2} \left(16 + 24\sin\theta + 9\sin^{2}\theta\right) d\theta.$$

Over the symmetric interval $\int_{-\pi/2}^{\pi/2}\sin\theta\,d\theta = 0$, and using $\sin^{2}\theta = \frac{1 - \cos 2\theta}{2}$,

$$\int_{-\pi/2}^{\pi/2} \sin^{2}\theta\,d\theta = \frac{\pi}{2}.$$

Hence

$$A = \frac{1}{2}\left(16\pi + 0 + 9\cdot\frac{\pi}{2}\right) = \frac{1}{2}\cdot\frac{41\pi}{2} = \frac{41\pi}{4} \approx 32.20.$$
