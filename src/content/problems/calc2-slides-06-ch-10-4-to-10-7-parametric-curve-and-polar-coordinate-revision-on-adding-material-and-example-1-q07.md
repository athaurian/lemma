---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 7
question_label: "Exercise 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the following integrals.

a) $\int_0^1 (x^2 - 4y)\,dx$, where $x = t+1$, $y = t^3+4$.

b) $\int_1^{\sqrt{3}} xy\,dy$, where $x = \sec t$, $y = \tan t$.

## Hint

In each part, express the differential and the limits in terms of the parameter before integrating.

## Solution

a) With $x = t + 1$ we have $dx = dt$. The limits $x = 0$ and $x = 1$ correspond to $t = -1$ and $t = 0$. Hence

$$\int_0^1 (x^2 - 4y)\,dx = \int_{-1}^{0} \left[(t+1)^2 - 4(t^3+4)\right] dt = \int_{-1}^{0} (-4t^3 + t^2 + 2t - 15)\,dt$$

$$= \left[-t^4 + \frac{t^3}{3} + t^2 - 15t\right]_{-1}^{0} = 0 - \frac{44}{3} = -\frac{44}{3}.$$

b) With $y = \tan t$ we have $dy = \sec^2 t\,dt$. The limits $y = 1$ and $y = \sqrt{3}$ correspond to $t = \pi/4$ and $t = \pi/3$. Hence

$$\int_1^{\sqrt{3}} xy\,dy = \int_{\pi/4}^{\pi/3} \sec t \cdot \tan t \cdot \sec^2 t\,dt = \int_{\pi/4}^{\pi/3} \sec^3 t \tan t\,dt = \left[\frac{\sec^3 t}{3}\right]_{\pi/4}^{\pi/3} = \frac{8 - 2\sqrt{2}}{3}.$$