---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 4
question_label: "Example 7"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate (a) $\int_1^3 y\,dx$ and (b) $\int_1^3 xy^2\,dx$, where $x = 2t - 1$ and $y = t^2 + 2$.

## Hint

Replace $x$, $y$, $dx$, and the limits of integration by their expressions in $t$.

## Solution

From $x = 2t - 1$, we have $dx = 2\,dt$. When $x = 1$, $t = 1$ and when $x = 3$, $t = 2$.

(a)

$$\int_1^3 y\,dx = \int_1^2 (t^2 + 2)2\,dt = 2\left[\frac{t^3}{3} + 2t\right]_1^2 = \frac{26}{3}.$$

(b)

$$\int_1^3 xy^2\,dx = \int_1^2 (2t - 1)(t^2 + 2)^2 2\,dt = 2\int_1^2 (2t^5 - t^4 + 8t^3 - 4t^2 + 8t - 4)\,dt = 86\frac{14}{15}.$$