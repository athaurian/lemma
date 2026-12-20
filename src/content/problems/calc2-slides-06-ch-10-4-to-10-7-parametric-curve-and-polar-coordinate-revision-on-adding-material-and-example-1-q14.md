---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q14"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 14
question_label: "Example 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The section restarts example numbering, so the printed label Example 1 repeats on another page."
  - "The answer is a sketch. It is described in the solution text instead of being embedded as a diagram."
---

## Problem

Graph the polar equation $r = 8\sin\theta$.

## Hint

Compute $r$ at multiples of $\pi/6$, plot the points on a polar grid, and decide how the negative values of $r$ retrace the curve.

## Solution

Substitute multiples of $\pi/6$ for $\theta$ and calculate the corresponding $r$-values:

| $\theta$ | $r$ | $\theta$ | $r$ |
| --- | --- | --- | --- |
| $0$ | $0$ | $\pi$ | $0$ |
| $\pi/6$ | $4$ | $7\pi/6$ | $-4$ |
| $\pi/3$ | $6.93$ | $4\pi/3$ | $-6.93$ |
| $\pi/2$ | $8$ | $3\pi/2$ | $-8$ |
| $2\pi/3$ | $6.93$ | $5\pi/3$ | $-6.93$ |
| $5\pi/6$ | $4$ | $11\pi/6$ | $-4$ |

Plotting these pairs gives a circle that passes through the pole and has its center on the positive $y$-axis. Indeed, multiplying by $r$ gives $r^2 = 8r\sin\theta$, that is $x^2 + y^2 = 8y$, or $x^2 + (y-4)^2 = 16$, a circle of radius 4 centered at $(0, 4)$.

As $\theta$ increases from $0$ to $2\pi$, the circle is traced twice: for $\pi \le \theta \le 2\pi$ the radius $r$ is negative, and the point $(r, \theta)$ coincides with $(-r, \theta + \pi)$ on the already-traced part. The graph is the circle $x^2 + (y-4)^2 = 16$, traced twice.