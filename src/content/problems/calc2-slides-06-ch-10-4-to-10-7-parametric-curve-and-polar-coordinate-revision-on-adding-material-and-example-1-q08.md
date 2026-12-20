---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 8
question_label: "Example 10.2.4"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area under the curve of the cycloid defined by the equations

$$x(t) = t - \sin t, \qquad y(t) = 1 - \cos t, \qquad 0 \le t \le 2\pi.$$

## Hint

For a curve given parametrically, the area under it is $A = \int_a^b y(t)\,x'(t)\,dt$.

## Solution

Using $A = \int_a^b y(t)x'(t)\,dt$, we have

$$A = \int_0^{2\pi} (1 - \cos t)(1 - \cos t)\,dt$$

$$= \int_0^{2\pi} (1 - 2\cos t + \cos^2 t)\,dt$$

$$= \int_0^{2\pi} \left(1 - 2\cos t + \frac{1 + \cos(2t)}{2}\right) dt$$

$$= \int_0^{2\pi} \left(\frac{3}{2} - 2\cos t + \frac{\cos(2t)}{2}\right) dt$$

$$= \left[\frac{3t}{2} - 2\sin t + \frac{\sin(2t)}{4}\right]_0^{2\pi}$$

$$= 3\pi.$$