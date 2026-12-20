---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q26"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 26
question_label: "Example 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 42)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The worked example spans pages 42 and 43 of the slide deck."
---

## Problem

Find the area of the region outside the cardioid $r = 1 + \cos\theta$ and inside the circle $r = \sqrt{3}\sin\theta$.

## Hint

Find the intersection angles first, then integrate $\frac{1}{2}\left[r_{\text{circle}}^2 - r_{\text{cardioid}}^2\right]$ between them.

## Solution

The graphs of the two curves are sketched in Figure 6 of the slide deck. We need the $\theta$-coordinates of the points of intersection, so we solve the two equations simultaneously:

$$1 + \cos\theta = \sqrt{3}\sin\theta$$

$$1 + 2\cos\theta + \cos^2\theta = 3\sin^2\theta$$

$$1 + 2\cos\theta + \cos^2\theta = 3(1 - \cos^2\theta)$$

$$4\cos^2\theta + 2\cos\theta - 2 = 0$$

$$2\cos^2\theta + \cos\theta - 1 = 0$$

$$(2\cos\theta - 1)(\cos\theta + 1) = 0$$

$$\cos\theta = \frac{1}{2} \quad \text{or} \quad \cos\theta = -1$$

$$\theta = \frac{\pi}{3} \quad \text{or} \quad \theta = \pi.$$

Now slice, approximate, and integrate:

$$A = \frac{1}{2}\int_{\pi/3}^{\pi} [3\sin^2\theta - (1 + \cos\theta)^2]\,d\theta$$

$$= \frac{1}{2}\int_{\pi/3}^{\pi} [3\sin^2\theta - 1 - 2\cos\theta - \cos^2\theta]\,d\theta$$

$$= \frac{1}{2}\int_{\pi/3}^{\pi} \left[\frac{3}{2}(1 - \cos 2\theta) - 1 - 2\cos\theta - \frac{1}{2}(1 + \cos 2\theta)\right] d\theta$$

$$= \frac{1}{2}\int_{\pi/3}^{\pi} [-2\cos\theta - 2\cos 2\theta]\,d\theta$$

$$= \frac{1}{2}[-2\sin\theta - \sin 2\theta]_{\pi/3}^{\pi}$$

$$= \frac{1}{2}\left[2\cdot\frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2}\right] = \frac{3\sqrt{3}}{4} \approx 1.299.$$