---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q29"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 29
question_label: "Exercise 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region inside circle $r = 3\sin\theta$ and outside cardioid $r = 1 + \sin\theta$.

## Hint

Find the intersection angles, then integrate $\frac{1}{2}\left[r_{\text{circle}}^2 - r_{\text{cardioid}}^2\right]$ over the interval where the circle is the outer curve.

## Solution

The curves meet where

$$3\sin\theta = 1 + \sin\theta \implies \sin\theta = \frac{1}{2} \implies \theta = \frac{\pi}{6} \text{ or } \theta = \frac{5\pi}{6}.$$

Between these angles the circle lies outside the cardioid, so

$$A = \frac{1}{2}\int_{\pi/6}^{5\pi/6} \left[(3\sin\theta)^2 - (1 + \sin\theta)^2\right] d\theta = \frac{1}{2}\int_{\pi/6}^{5\pi/6} (8\sin^2\theta - 2\sin\theta - 1)\,d\theta.$$

Using $8\sin^2\theta = 4(1 - \cos 2\theta)$, an antiderivative is

$$4\theta - 2\sin 2\theta + 2\cos\theta - \theta = 3\theta - 2\sin 2\theta + 2\cos\theta.$$

At $\theta = 5\pi/6$ this equals $\frac{5\pi}{2} + \sqrt{3} - \sqrt{3} = \frac{5\pi}{2}$, and at $\theta = \pi/6$ it equals $\frac{\pi}{2} - \sqrt{3} + \sqrt{3} = \frac{\pi}{2}$. Therefore

$$A = \frac{1}{2}\left(\frac{5\pi}{2} - \frac{\pi}{2}\right) = \frac{1}{2}(2\pi) = \pi.$$