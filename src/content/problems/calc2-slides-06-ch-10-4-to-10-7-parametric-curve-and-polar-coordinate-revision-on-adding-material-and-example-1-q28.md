---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q28"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 28
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region inside the lemniscate $r^2 = 9\sin 2\theta$

## Hint

The lemniscate exists only where $\sin 2\theta \ge 0$, and its two loops are congruent. Find one loop and double it.

## Solution

One loop is traced for $0 \le \theta \le \pi/2$, where $\sin 2\theta \ge 0$. Its area is

$$\frac{1}{2}\int_0^{\pi/2} 9\sin 2\theta\,d\theta = \frac{9}{2}\left[-\frac{\cos 2\theta}{2}\right]_0^{\pi/2} = \frac{9}{2}\cdot 1 = \frac{9}{2}.$$

The other loop, for $\pi \le \theta \le 3\pi/2$, has the same area, so the area of the region inside the whole lemniscate is

$$2\cdot\frac{9}{2} = 9.$$