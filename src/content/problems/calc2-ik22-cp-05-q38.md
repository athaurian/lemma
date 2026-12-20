---
id: "calc2-ik22-cp-05-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 38
question_label: "B18"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-05-q38.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Carilah luas daerah yang berada di dalam kedua kurva.

$$r = 3\cos(\theta), \qquad r = \sin(\theta)$$

## Hint

The two curves are circles. Find where they meet, decide which radius is smaller on each side of the intersection, and integrate $\frac{1}{2}r_{\min}^{2}$ over $0 \le \theta \le \frac{\pi}{2}$.

## Solution

The curves meet where

$$3\cos\theta = \sin\theta \iff \tan\theta = 3 \iff \theta = \alpha, \quad \alpha = \arctan 3 \approx 71.57^\circ.$$

The circle $r = 3\cos\theta$ lies entirely on the right of the pole, so the common region is swept for $0 \le \theta \le \frac{\pi}{2}$. On $0 \le \theta \le \alpha$ the smaller radius is $r = \sin\theta$, and on $\alpha \le \theta \le \frac{\pi}{2}$ it is $r = 3\cos\theta$. Hence

$$A = \frac{1}{2}\left[\int_{0}^{\alpha} \sin^{2}\theta\,d\theta + \int_{\alpha}^{\pi/2} 9\cos^{2}\theta\,d\theta\right].$$

Since $\sin 2\alpha = \frac{2\tan\alpha}{1 + \tan^{2}\alpha} = \frac{3}{5}$,

$$\int_{0}^{\alpha} \sin^{2}\theta\,d\theta = \left[\frac{\theta}{2} - \frac{\sin 2\theta}{4}\right]_{0}^{\alpha} = \frac{\alpha}{2} - \frac{3}{20},$$

$$\int_{\alpha}^{\pi/2} 9\cos^{2}\theta\,d\theta = 9\left[\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right]_{\alpha}^{\pi/2} = 9\left(\frac{\pi}{4} - \frac{\alpha}{2} - \frac{3}{20}\right) = \frac{9\pi}{4} - \frac{9\alpha}{2} - \frac{27}{20}.$$

Adding and halving,

$$A = \frac{1}{2}\left(\frac{9\pi}{4} - 4\alpha - \frac{3}{2}\right) = \frac{9\pi}{8} - \frac{3}{4} - 2\arctan 3 \approx 0.29.$$
