---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 10
question_label: "Example 10.2.6"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The worked example spans pages 16 and 17 of the slide deck."
---

## Problem

Find the surface area of a sphere of radius $r$ centered at the origin.

## Hint

Revolve the upper semicircle about the $x$-axis and use $S = 2\pi\int_a^b y(t)\sqrt{(x'(t))^2 + (y'(t))^2}\,dt$.

## Solution

We start with the curve defined by the equations

$$x(t) = r\cos t, \qquad y(t) = r\sin t, \qquad 0 \le t \le \pi.$$

This generates an upper semicircle of radius $r$ centered at the origin. When this curve is revolved around the $x$-axis, it generates a sphere of radius $r$. To calculate the surface area of the sphere, we use

$$S = 2\pi\int_a^b y(t)\sqrt{(x'(t))^2 + (y'(t))^2}\,dt$$

$$= 2\pi\int_0^{\pi} r\sin t\sqrt{(-r\sin t)^2 + (r\cos t)^2}\,dt$$

$$= 2\pi\int_0^{\pi} r\sin t\sqrt{r^2\sin^2 t + r^2\cos^2 t}\,dt$$

$$= 2\pi\int_0^{\pi} r\sin t\sqrt{r^2(\sin^2 t + \cos^2 t)}\,dt$$

$$= 2\pi\int_0^{\pi} r^2\sin t\,dt$$

$$= 2\pi r^2\left(-\cos t\Big|_0^{\pi}\right)$$

$$= 2\pi r^2(-\cos\pi + \cos 0)$$

$$= 4\pi r^2 \text{ units}^2.$$

This is, in fact, the formula for the surface area of a sphere.