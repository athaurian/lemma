---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 13
question_label: "Exercise 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the surface area of the solid obtained by rotating the following parametric curve about the $x$-axis.

$$x = \cos^3\theta, \qquad y = \sin^3\theta, \qquad \text{for } 0 \le \theta \le \frac{\pi}{2}$$

## Hint

For rotation about the $x$-axis, $S = 2\pi\int_a^b y(\theta)\sqrt{(x'(\theta))^2 + (y'(\theta))^2}\,d\theta$.

## Solution

Differentiating,

$$x'(\theta) = -3\cos^2\theta\sin\theta, \qquad y'(\theta) = 3\sin^2\theta\cos\theta.$$

Then

$$(x')^2 + (y')^2 = 9\cos^4\theta\sin^2\theta + 9\sin^4\theta\cos^2\theta = 9\sin^2\theta\cos^2\theta(\sin^2\theta + \cos^2\theta) = 9\sin^2\theta\cos^2\theta,$$

so on $[0, \pi/2]$, where both sine and cosine are nonnegative, the square root is $3\sin\theta\cos\theta$. Hence

$$S = 2\pi\int_0^{\pi/2} \sin^3\theta \cdot 3\sin\theta\cos\theta\,d\theta = 6\pi\int_0^{\pi/2} \sin^4\theta\cos\theta\,d\theta = 6\pi\left[\frac{\sin^5\theta}{5}\right]_0^{\pi/2} = \frac{6\pi}{5}.$$