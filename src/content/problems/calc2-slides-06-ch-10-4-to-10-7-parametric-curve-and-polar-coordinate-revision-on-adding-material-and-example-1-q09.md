---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 9
question_label: "Example 10.2.5"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
---

## Problem

Find the arc length of the semicircle defined by the equations

$$x(t) = 3\cos t, \qquad y(t) = 3\sin t, \qquad 0 \le t \le \pi.$$

## Hint

Use $s = \int_{t_1}^{t_2} \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$.

## Solution

The values $t = 0$ to $t = \pi$ trace out the semicircle. To determine its length, use the arc length formula:

$$s = \int_{t_1}^{t_2} \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$$

$$= \int_0^{\pi} \sqrt{(-3\sin t)^2 + (3\cos t)^2}\,dt$$

$$= \int_0^{\pi} \sqrt{9\sin^2 t + 9\cos^2 t}\,dt$$

$$= \int_0^{\pi} \sqrt{9(\sin^2 t + \cos^2 t)}\,dt$$

$$= \int_0^{\pi} 3\,dt = 3t\Big|_0^{\pi}$$

$$= 3\pi \text{ units.}$$

This is the arc length of the semicircle of radius 3, equal to its radius times $\pi$.