---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 2
question_label: "Example 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Show that

$$x = a\cos t, \qquad y = b\sin t, \qquad 0 \le t \le 2\pi$$

represents the ellipse shown in Figure 3.

## Hint

Solve each equation for the trigonometric factor, square, and add, using $\cos^2 t + \sin^2 t = 1$.

## Solution

We solve the equations for $\cos t$ and $\sin t$, then square and add:

$$\left(\frac{x}{a}\right)^2 + \left(\frac{y}{b}\right)^2 = \cos^2 t + \sin^2 t = 1,$$

so

$$\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1.$$

A quick check of a few values for $t$ convinces us that we do get the complete ellipse. In particular, $t = 0$ and $t = 2\pi$ give the same point, namely $(a, 0)$. If $a = b$, we get the circle $x^2 + y^2 = a^2$.