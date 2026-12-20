---
id: "calc2-ik22-cp-05-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q36.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang berada di dalam kurva pertama dan berada di luar kurva kedua.

$$r = 3\cos(\theta), \qquad r = 1 + \cos(\theta)$$

## Hint

Find the intersection angles, then integrate $\frac{1}{2}\left(r_{\text{outer}}^{2} - r_{\text{inner}}^{2}\right)$ between them.

## Solution

The curves meet where

$$3\cos\theta = 1 + \cos\theta \iff 2\cos\theta = 1 \iff \theta = \pm\frac{\pi}{3}.$$

Between these angles $3\cos\theta \ge 1 + \cos\theta$, so the circle $r = 3\cos\theta$ is the outer curve. Hence

$$A = \frac{1}{2}\int_{-\pi/3}^{\pi/3} \left(9\cos^{2}\theta - (1 + \cos\theta)^{2}\right) d\theta = \frac{1}{2}\int_{-\pi/3}^{\pi/3} \left(8\cos^{2}\theta - 2\cos\theta - 1\right) d\theta.$$

With $8\cos^{2}\theta = 4 + 4\cos 2\theta$ the integrand is $3 + 4\cos 2\theta - 2\cos\theta$, so

$$A = \frac{1}{2}\left[3\theta + 2\sin 2\theta - 2\sin\theta\right]_{-\pi/3}^{\pi/3} = \frac{1}{2}\left[\left(\pi + \sqrt{3} - \sqrt{3}\right) - \left(-\pi - \sqrt{3} + \sqrt{3}\right)\right] = \frac{1}{2}\cdot 2\pi = \pi \approx 3.14.$$
