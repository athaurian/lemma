---
id: "calc2-ik22-cp-05-q32"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q32.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang dilingkupi oleh satu putaran penuh dari kurva berikut.

$$r = 1 + 2\sin(\theta) \quad \text{(inner loop)}$$

## Hint

The inner loop is traced where $r \le 0$, that is $\sin\theta \le -\frac{1}{2}$. Find those limits, then integrate $\frac{1}{2}r^{2}$.

## Solution

The inner loop is the part where $r \le 0$:

$$1 + 2\sin\theta \le 0 \iff \sin\theta \le -\frac{1}{2} \iff \theta \in \left[\frac{7\pi}{6}, \frac{11\pi}{6}\right].$$

Then

$$A = \frac{1}{2}\int_{7\pi/6}^{11\pi/6} \left(1 + 2\sin\theta\right)^{2} d\theta.$$

Expand and use $\sin^{2}\theta = \frac{1 - \cos 2\theta}{2}$:

$$\left(1 + 2\sin\theta\right)^{2} = 1 + 4\sin\theta + 4\sin^{2}\theta = 3 + 4\sin\theta - 2\cos 2\theta,$$

so an antiderivative is $3\theta - 4\cos\theta - \sin 2\theta$. Evaluating,

$$\left[3\theta - 4\cos\theta - \sin 2\theta\right]_{7\pi/6}^{11\pi/6} = \left(\frac{11\pi}{2} - \frac{3\sqrt{3}}{2}\right) - \left(\frac{7\pi}{2} + \frac{3\sqrt{3}}{2}\right) = 2\pi - 3\sqrt{3}.$$

Therefore

$$A = \frac{1}{2}\left(2\pi - 3\sqrt{3}\right) = \pi - \frac{3\sqrt{3}}{2} \approx 0.54.$$
