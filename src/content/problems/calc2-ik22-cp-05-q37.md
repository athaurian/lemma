---
id: "calc2-ik22-cp-05-q37"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 37
question_label: "B17"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q37.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang berada di dalam kurva pertama dan berada di luar kurva kedua.

$$r = 3\sin(\theta), \qquad r = 2 - \sin(\theta)$$

## Hint

Find the intersection angles, then integrate $\frac{1}{2}\left(r_{\text{outer}}^{2} - r_{\text{inner}}^{2}\right)$ between them.

## Solution

The curves meet where

$$3\sin\theta = 2 - \sin\theta \iff 4\sin\theta = 2 \iff \sin\theta = \frac{1}{2} \iff \theta = \frac{\pi}{6}, \frac{5\pi}{6}.$$

Between these angles $3\sin\theta \ge 2 - \sin\theta$, so the circle $r = 3\sin\theta$ is the outer curve. Hence

$$A = \frac{1}{2}\int_{\pi/6}^{5\pi/6} \left(9\sin^{2}\theta - (2 - \sin\theta)^{2}\right) d\theta = \frac{1}{2}\int_{\pi/6}^{5\pi/6} \left(8\sin^{2}\theta + 4\sin\theta - 4\right) d\theta.$$

With $8\sin^{2}\theta = 4 - 4\cos 2\theta$ the integrand simplifies to $4\sin\theta - 4\cos 2\theta$, so

$$A = \frac{1}{2}\left[-4\cos\theta - 2\sin 2\theta\right]_{\pi/6}^{5\pi/6} = \frac{1}{2}\left[\left(2\sqrt{3} + \sqrt{3}\right) - \left(-2\sqrt{3} - \sqrt{3}\right)\right] = 3\sqrt{3} \approx 5.20.$$
