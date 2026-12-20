---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 20
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Name the curve for each polar equations below. If it is conic, determine its eccentricity.

a) $r = \frac{3}{\sin\theta}$

b) $r = \frac{6}{2 + \sin\theta}$

c) $r = \frac{4}{2 + 2\cos\left(\theta - \frac{\pi}{3}\right)}$

d) $r = \frac{4}{\frac{1}{2} + \cos(\theta - \pi)}$

## Hint

Rewrite each equation as $\frac{ed}{1 + e\cos(\theta - \theta_0)}$ or $\frac{ed}{1 + e\sin(\theta - \theta_0)}$, then compare $e$ with 1.

## Solution

a) Since $r\sin\theta = y$, we get $y = 3$, a horizontal line (not a conic).

b) $r = \frac{6}{2 + \sin\theta} = \frac{3}{1 + \frac{1}{2}\sin\theta}$: an ellipse with eccentricity $e = \frac{1}{2}$.

c) $r = \frac{4}{2 + 2\cos\left(\theta - \frac{\pi}{3}\right)} = \frac{2}{1 + \cos\left(\theta - \frac{\pi}{3}\right)}$: a parabola with eccentricity $e = 1$, with its axis rotated to the direction $\theta = \frac{\pi}{3}$.

d) Since $\cos(\theta - \pi) = -\cos\theta$,

$$r = \frac{4}{\frac{1}{2} + \cos(\theta - \pi)} = \frac{8}{1 - 2\cos\theta} = \frac{8}{1 + 2\cos(\theta - \pi)},$$

a hyperbola with eccentricity $e = 2$.