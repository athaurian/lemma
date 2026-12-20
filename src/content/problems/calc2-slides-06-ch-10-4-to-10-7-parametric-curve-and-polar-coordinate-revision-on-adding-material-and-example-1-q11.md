---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 11
question_label: "Exercise 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints y = 6(theta - cos theta), where a cycloid would have y = 6(1 - cos theta). The statement is kept verbatim."
---

## Problem

Determine the area under the parametric curve given by $x = 6(\theta - \sin\theta)$, $y = 6(\theta - \cos\theta)$, for $0 \le \theta \le 2\pi$.

## Hint

Use $A = \int y\,dx = \int_a^b y(\theta)\,x'(\theta)\,d\theta$.

## Solution

Since $x = 6(\theta - \sin\theta)$, we have $x'(\theta) = 6(1 - \cos\theta)$, so

$$A = \int_0^{2\pi} 6(\theta - \cos\theta) \cdot 6(1 - \cos\theta)\,d\theta = 36\int_0^{2\pi} (\theta - \cos\theta)(1 - \cos\theta)\,d\theta.$$

Expanding the integrand,

$$(\theta - \cos\theta)(1 - \cos\theta) = \theta - \theta\cos\theta - \cos\theta + \cos^2\theta,$$

so an antiderivative is

$$\frac{\theta^2}{2} - (\theta\sin\theta + \cos\theta) - \sin\theta + \frac{\theta}{2} + \frac{\sin(2\theta)}{4}.$$

At $\theta = 2\pi$ this equals $2\pi^2 + \pi - 1$, and at $\theta = 0$ it equals $-1$. Therefore

$$A = 36\left[(2\pi^2 + \pi - 1) - (-1)\right] = 36(2\pi^2 + \pi) = 72\pi^2 + 36\pi.$$