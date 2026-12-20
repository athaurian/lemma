---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 3
question_label: "Example 6"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The section restarts example numbering, so the printed label Example 6 does not follow Examples 1 and 2 of the same deck."
---

## Problem

Find the first two derivatives $dy/dx$ and $d^2y/dx^2$ for the function determined by

$$x = 5\cos t, \qquad y = 4\sin t, \qquad 0 < t < 3$$

and evaluate them at $t = \pi/6$ (see Example 2).

## Hint

Use $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, then differentiate $\frac{dy}{dx}$ about $t$ and divide again by $\frac{dx}{dt}$ for the second derivative.

## Solution

Let $y'$ denote $\frac{dy}{dx}$. Since $\frac{dx}{dt} = -5\sin t$ and $\frac{dy}{dt} = 4\cos t$,

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{4\cos t}{-5\sin t} = -\frac{4}{5}\cot t.$$

For the second derivative, differentiate $y'$ about $t$ and divide by $\frac{dx}{dt}$:

$$\frac{d^2y}{dx^2} = \frac{dy'}{dx} = \frac{dy'/dt}{dx/dt} = \frac{\frac{4}{5}\csc^2 t}{-5\sin t} = -\frac{4}{25}\csc^3 t.$$

At $t = \pi/6$,

$$\frac{dy}{dx} = \frac{-4\sqrt{3}}{5}, \qquad \frac{d^2y}{dx^2} = \frac{-4}{25}(8) = -\frac{32}{25}.$$

The first value is the slope of the tangent line to the ellipse $x^2/25 + y^2/16 = 1$ at the point $(5\sqrt{3}/2, 2)$. You can check that this is so by implicit differentiation.