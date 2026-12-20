---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 5
question_label: "Exercise 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints 'close' for 'closed', kept verbatim."
---

## Problem

For the following parametric equations, sketch the graphs, determine whether the graph close or not and simple or not, and find the cartesian equation of the curve by removing the parameter.

a) $x = 2\sqrt{t-2}$, $y = 3\sqrt{4-t}$, $2 \le t \le 4$

b) $x = -2\sin r$, $y = -3\cos r$, $0 \le r \le 4\pi$

## Hint

For each part, eliminate the parameter with the identity that links the two equations, then compare the endpoints and check whether the curve retraces itself.

## Solution

a) Put $u = t - 2$. Then $0 \le u \le 2$ and $4 - t = 2 - u$. From $x = 2\sqrt{u}$ we get $u = x^2/4$, and from $y = 3\sqrt{2-u}$ we get $2 - u = y^2/9$. Hence

$$\frac{x^2}{4} + \frac{y^2}{9} = 2, \qquad \text{or} \qquad \frac{x^2}{8} + \frac{y^2}{18} = 1,$$

an ellipse. As $t$ runs from $2$ to $4$, $x$ increases from $0$ to $2\sqrt{2}$ while $y$ decreases from $3\sqrt{2}$ to $0$. The endpoints $(0, 3\sqrt{2})$ and $(2\sqrt{2}, 0)$ differ, so the graph is not closed. Since $x$ is strictly increasing, distinct values of $t$ give distinct points, so the arc is simple.

b) Since $\sin^2 r + \cos^2 r = 1$,

$$\frac{x^2}{4} + \frac{y^2}{9} = \sin^2 r + \cos^2 r = 1,$$

an ellipse. At $r = 0$ the point is $(0, -3)$, and at $r = 4\pi$ it is again $(0, -3)$, so the graph is closed. The functions have period $2\pi$, so on $[0, 4\pi]$ the ellipse is traced twice and the curve is not simple.