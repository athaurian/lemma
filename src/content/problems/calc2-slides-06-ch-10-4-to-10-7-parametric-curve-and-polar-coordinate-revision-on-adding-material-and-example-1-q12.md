---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 12
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The curve is printed in t but the interval is printed in theta. The statement is kept verbatim."
---

## Problem

Determine the length of the parametric curve given by $x = 3\sin t$, $y = 3\cos t$, for $0 \le \theta \le 2\pi$.

## Hint

The speed is constant here, so the length is speed times the length of the interval.

## Solution

We have $x'(t) = 3\cos t$ and $y'(t) = -3\sin t$, so

$$\sqrt{(x'(t))^2 + (y'(t))^2} = \sqrt{9\cos^2 t + 9\sin^2 t} = \sqrt{9(\sin^2 t + \cos^2 t)} = 3.$$

Because the interval has length $2\pi$,

$$L = \int_0^{2\pi} 3\,dt = 3t\Big|_0^{2\pi} = 6\pi.$$

The curve is the circle of radius 3, and one full turn has length $2\pi \cdot 3 = 6\pi$.