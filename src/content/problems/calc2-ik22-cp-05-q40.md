---
id: "calc2-ik22-cp-05-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q40.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The instruction for problem 20 ('Carilah luas daerah yang berada di dalam kedua kurva.') is printed on page 2, while the item itself is printed on page 3."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang berada di dalam kedua kurva.

$$r^{2} = \sin(2\theta), \qquad r^{2} = \cos(2\theta)$$

## Hint

Both curves are lemniscates. Find where both right-hand sides are nonnegative, and in each such sector integrate $\frac{1}{2}\min\left(\sin 2\theta, \cos 2\theta\right)$.

## Solution

The curves meet where

$$\sin 2\theta = \cos 2\theta \iff \tan 2\theta = 1 \iff \theta = \frac{\pi}{8} + k\frac{\pi}{2}.$$

Both $r^{2}$ are nonnegative only for $\theta \in \left[0, \frac{\pi}{4}\right]$ and $\theta \in \left[\pi, \frac{5\pi}{4}\right]$, and the two sectors are congruent. In $\left[0, \frac{\pi}{4}\right]$ the smaller of $\sin 2\theta$ and $\cos 2\theta$ is $\sin 2\theta$ on $\left[0, \frac{\pi}{8}\right]$ and $\cos 2\theta$ on $\left[\frac{\pi}{8}, \frac{\pi}{4}\right]$. Hence

$$A = 2\cdot\frac{1}{2}\int_{0}^{\pi/4} \min\left(\sin 2\theta, \cos 2\theta\right) d\theta = \int_{0}^{\pi/8} \sin 2\theta\,d\theta + \int_{\pi/8}^{\pi/4} \cos 2\theta\,d\theta.$$

Evaluating the two integrals,

$$\int_{0}^{\pi/8} \sin 2\theta\,d\theta = \frac{1 - \cos\frac{\pi}{4}}{2} = \frac{1 - \frac{\sqrt{2}}{2}}{2}, \qquad \int_{\pi/8}^{\pi/4} \cos 2\theta\,d\theta = \frac{\sin\frac{\pi}{2} - \sin\frac{\pi}{4}}{2} = \frac{1 - \frac{\sqrt{2}}{2}}{2}.$$

Therefore

$$A = 1 - \frac{\sqrt{2}}{2} \approx 0.29.$$
