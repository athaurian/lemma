---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 16
question_label: "Example 4"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the graph of $r = 8\sin\theta$ (Example 1) is a circle and that the graph of $r = 2/(1 - \cos\theta)$ (Example 2) is a parabola by changing to Cartesian coordinates.

## Hint

Use $x = r\cos\theta$, $y = r\sin\theta$, and $r^2 = x^2 + y^2$, multiplying by $r$ when that clears the denominator.

## Solution

If we multiply $r = 8\sin\theta$ by $r$, we get

$$r^2 = 8r\sin\theta,$$

which, in Cartesian coordinates, is

$$x^2 + y^2 = 8y,$$

and may be written successively as

$$x^2 + y^2 - 8y = 0,$$

$$x^2 + y^2 - 8y + 16 = 16,$$

$$x^2 + (y - 4)^2 = 16.$$

The latter is the equation of a circle of radius 4 centered at $(0, 4)$.

The second equation is handled by the following steps:

$$r = \frac{2}{1 - \cos\theta}$$

$$r - r\cos\theta = 2$$

$$r - x = 2$$

$$r = x + 2$$

$$r^2 = x^2 + 4x + 4$$

$$x^2 + y^2 = x^2 + 4x + 4$$

$$y^2 = 4(x + 1).$$

We recognize the last equation as that of a parabola with vertex at $(-1, 0)$ and focus at the origin.