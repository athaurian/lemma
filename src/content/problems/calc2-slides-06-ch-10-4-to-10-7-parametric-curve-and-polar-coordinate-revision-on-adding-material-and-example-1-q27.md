---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q27"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 27
question_label: "Exercise 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region inside the limaçon $r = 2 + \cos\theta$.

## Hint

The limaçon is traced once for $0 \le \theta \le 2\pi$. Use $A = \frac{1}{2}\int_0^{2\pi} (2 + \cos\theta)^2\,d\theta$.

## Solution

The curve is traced once over $0 \le \theta \le 2\pi$, so

$$A = \frac{1}{2}\int_0^{2\pi} (2 + \cos\theta)^2\,d\theta = \frac{1}{2}\int_0^{2\pi} (4 + 4\cos\theta + \cos^2\theta)\,d\theta.$$

Using $\int_0^{2\pi}\cos\theta\,d\theta = 0$ and $\int_0^{2\pi}\cos^2\theta\,d\theta = \pi$,

$$A = \frac{1}{2}(4\cdot 2\pi + 0 + \pi) = \frac{1}{2}(9\pi) = \frac{9\pi}{2}.$$