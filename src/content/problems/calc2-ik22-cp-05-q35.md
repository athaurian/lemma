---
id: "calc2-ik22-cp-05-q35"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q35.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang berada di dalam kurva pertama dan berada di luar kurva kedua.

$$r^{2} = 8\cos(2\theta), \qquad r = 2$$

## Hint

The circle is $r = 2$, so the integrand is $8\cos 2\theta - 4$. Find the intersection angles and use the symmetry of the two lobes of the lemniscate.

## Solution

The curves meet where

$$8\cos 2\theta = 4 \iff \cos 2\theta = \frac{1}{2} \iff \theta = \pm\frac{\pi}{6}$$

in the right lobe, and at $\theta = \pi \pm \frac{\pi}{6}$ in the left lobe. For $|\theta| \le \frac{\pi}{6}$ the lemniscate lies outside the circle.

One lobe contributes

$$A_{1} = \frac{1}{2}\int_{-\pi/6}^{\pi/6} \left(8\cos 2\theta - 4\right) d\theta = \int_{0}^{\pi/6} \left(8\cos 2\theta - 4\right) d\theta = \left[4\sin 2\theta - 4\theta\right]_{0}^{\pi/6} = 2\sqrt{3} - \frac{2\pi}{3}.$$

Both lobes are congruent, so

$$A = 2A_{1} = 4\sqrt{3} - \frac{4\pi}{3} \approx 2.74.$$
