---
id: "calc2-ik22-cp-05-q39"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 39
question_label: "B19"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q39.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang berada di dalam kedua kurva.

$$r = \sin(2\theta), \qquad r = \cos(2\theta)$$

## Hint

Both curves are four-petal roses. Find the common petals' boundaries in $0 \le \theta \le \frac{\pi}{4}$ and use symmetry.

## Solution

The curves meet where

$$\sin 2\theta = \cos 2\theta \iff \tan 2\theta = 1 \iff \theta = \frac{\pi}{8} + k\frac{\pi}{2}.$$

A half-turn maps both roses to themselves, and in $0 \le \theta \le \frac{\pi}{4}$ both radii are nonnegative. There the smaller radius bounds the common region: $\sin 2\theta$ for $0 \le \theta \le \frac{\pi}{8}$ and $\cos 2\theta$ for $\frac{\pi}{8} \le \theta \le \frac{\pi}{4}$.

By the symmetries of the two roses this piece occurs 8 times around the pole, so

$$A = 8\cdot\frac{1}{2}\left[\int_{0}^{\pi/8} \sin^{2}(2\theta)\,d\theta + \int_{\pi/8}^{\pi/4} \cos^{2}(2\theta)\,d\theta\right].$$

Each integral equals $\frac{\pi}{16} - \frac{1}{8}$:

$$\int_{0}^{\pi/8} \sin^{2}(2\theta)\,d\theta = \left[\frac{\theta}{2} - \frac{\sin 4\theta}{8}\right]_{0}^{\pi/8} = \frac{\pi}{16} - \frac{1}{8}, \qquad \int_{\pi/8}^{\pi/4} \cos^{2}(2\theta)\,d\theta = \left[\frac{\theta}{2} + \frac{\sin 4\theta}{8}\right]_{\pi/8}^{\pi/4} = \frac{\pi}{16} - \frac{1}{8}.$$

Therefore

$$A = 8\cdot\frac{1}{2}\cdot 2\left(\frac{\pi}{16} - \frac{1}{8}\right) = \frac{\pi}{2} - 1 \approx 0.57.$$
