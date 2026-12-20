---
id: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1-q21"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06 CH 10-4 to 10-7 Parametric Curve and Polar Coordinate (Revision on Adding Material and Example)"
paper_slug: "calc2-slides-06-ch-10-4-to-10-7-parametric-curve-and-polar-coordinate-revision-on-adding-material-and-example-1"
question_number: 21
question_label: "Example 1"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/5. Sistem Koordinat Polar/06-CH 10-4 to 10-7 Parametric Curve and Polar Coordinate - Revision on Adding Material and Example (1).pdf (p. 32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The section restarts example numbering, so the printed label Example 1 repeats on another page."
  - "The answer is a sketch. It is described in the solution text instead of being embedded as a diagram."
---

## Problem

Analyze the equation $r = 2 + 4\cos\theta$ for symmetry and sketch its graph.

## Hint

Apply the three symmetry tests for polar graphs, then tabulate $r$ at multiples of $\pi/6$ and note where $r$ changes sign.

## Solution

Because cosine is an even function, $\cos(-\theta) = \cos\theta$, so replacing $(r, \theta)$ by $(r, -\theta)$ does not change the equation. The graph is symmetric about the $x$-axis (the polar axis).

The other two tests fail. Replacing $\theta$ by $\pi - \theta$ gives $r = 2 - 4\cos\theta$, which is not equivalent. Replacing $\theta$ by $\pi + \theta$ also gives $r = 2 - 4\cos\theta$, so the graph is not symmetric about the $y$-axis or the origin.

| $\theta$ | $r$ | $\theta$ | $r$ |
| --- | --- | --- | --- |
| $0$ | $6$ | $2\pi/3$ | $0$ |
| $\pi/6$ | $5.5$ | $3\pi/4$ | $-0.8$ |
| $\pi/3$ | $4$ | $5\pi/6$ | $-1.5$ |
| $\pi/2$ | $2$ | $\pi$ | $-2$ |
| $7\pi/12$ | $1.0$ | | |

Plotting gives a limaçon with an inner loop, symmetric about the polar axis. The outer loop reaches $(6, 0)$ and passes through the pole at $\theta = 2\pi/3$ and $\theta = 4\pi/3$. Between those angles $r$ is negative, which traces the small inner loop, reaching the point $(2, 0)$ at $\theta = \pi$.