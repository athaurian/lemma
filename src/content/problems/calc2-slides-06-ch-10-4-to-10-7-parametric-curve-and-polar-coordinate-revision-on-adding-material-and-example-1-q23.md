---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q23"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 23
question_label: "Example 3"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 36)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer is a sketch. It is described in the solution text instead of being embedded as a diagram."
---

## Problem

Analyze $r = 4\sin 2\theta$ for symmetry and sketch its graph.

## Hint

Check all three symmetry tests by substituting $-\theta$, $\pi - \theta$, and $\pi + \theta$ into $\sin 2\theta$, then tabulate values on $[0, \pi/2]$ and use the symmetries.

## Solution

You can check that $r = 4\sin 2\theta$ satisfies all three symmetry tests. For example, it meets Test 1 since

$$\sin(2(\pi - \theta)) = \sin(2\pi - 2\theta) = -\sin 2\theta,$$

and so replacing $(r, \theta)$ by $(-r, \pi - \theta)$ produces an equivalent equation.

| $\theta$ | $r$ | $\theta$ | $r$ |
| --- | --- | --- | --- |
| $0$ | $0$ | $2\pi/3$ | $-3.5$ |
| $\pi/12$ | $2$ | $5\pi/6$ | $-3.5$ |
| $\pi/8$ | $2.8$ | $\pi$ | $0$ |
| $\pi/6$ | $3.5$ | $7\pi/6$ | $3.5$ |
| $\pi/4$ | $4$ | $4\pi/3$ | $3.5$ |
| $\pi/3$ | $3.5$ | $3\pi/2$ | $0$ |
| $3\pi/8$ | $2.8$ | $5\pi/3$ | $-3.5$ |
| $5\pi/12$ | $2$ | $11\pi/6$ | $-3.5$ |
| $\pi/2$ | $0$ | $2\pi$ | $0$ |

The graph is a four-leaved rose. The leaves lie along the directions where $|\sin 2\theta| = 1$, that is $\theta = \pi/4, 3\pi/4, 5\pi/4, 7\pi/4$, and each leaf reaches distance 4. The curve passes through the pole at $\theta = k\pi/2$. The arrows on the curve indicate the direction $P(r, \theta)$ moves as $\theta$ increases from $0$ to $2\pi$.