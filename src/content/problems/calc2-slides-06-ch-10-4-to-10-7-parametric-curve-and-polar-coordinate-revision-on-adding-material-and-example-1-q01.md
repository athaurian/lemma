---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 1
question_label: "Example 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Eliminate the parameter in

$$x = t^2 + 2t, \qquad y = t - 3, \qquad -2 \le t \le 3.$$

Then identify the corresponding curve and sketch its graph.

## Hint

Solve the linear equation for $t$, substitute into the other equation, then complete the square to recognize the curve.

## Solution

From $y = t - 3$ we get $t = y + 3$. Substituting into $x = t^2 + 2t$,

$$x = (y + 3)^2 + 2(y + 3) = y^2 + 8y + 15,$$

or

$$x + 1 = (y + 4)^2.$$

This is a parabola with vertex $(-1, -4)$, opening to the right. Since $-2 \le t \le 3$, only the arc with $-5 \le y \le 0$ is traced:

| $t$ | $x$ | $y$ |
| --- | --- | --- |
| $-2$ | $0$ | $-5$ |
| $-1$ | $-1$ | $-4$ |
| $0$ | $0$ | $-3$ |
| $1$ | $3$ | $-2$ |
| $2$ | $8$ | $-1$ |
| $3$ | $15$ | $0$ |

The arrowhead points in the direction of increasing $t$: the curve starts at $(0, -5)$, passes through the vertex $(-1, -4)$, and ends at $(15, 0)$.