---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 6
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Determine $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$ from the following parametric equations.

a) $x = 6s^2$, $y = -2s^3$, $s \neq 0$

b) $x = 1 - \cos t$, $y = 1 + \sin t$, $t \neq n\pi$

## Hint

Compute $\frac{dy/dt}{dx/dt}$ first, then differentiate that result about $t$ and divide once more by $\frac{dx}{dt}$.

## Solution

a) Here $\frac{dx}{ds} = 12s$ and $\frac{dy}{ds} = -6s^2$, so

$$\frac{dy}{dx} = \frac{-6s^2}{12s} = -\frac{s}{2}, \qquad \frac{d^2y}{dx^2} = \frac{\frac{d}{ds}\left(-\frac{s}{2}\right)}{\frac{dx}{ds}} = \frac{-\frac{1}{2}}{12s} = -\frac{1}{24s}.$$

b) Here $\frac{dx}{dt} = \sin t$ and $\frac{dy}{dt} = \cos t$, so

$$\frac{dy}{dx} = \frac{\cos t}{\sin t} = \cot t, \qquad \frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(\cot t)}{\frac{dx}{dt}} = \frac{-\csc^2 t}{\sin t} = -\csc^3 t.$$