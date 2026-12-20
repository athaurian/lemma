---
id: "calc2-ik22-cp-05-q21"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP05 - Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "First entry of Bagian B. Bagian A and Bagian B both restart numbering at 1, so ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Sketsakan kurva dari persamaan polar berikut.

$$r = 2(1 + \cos\theta)$$

## Hint

Test the three standard symmetries first, then compute $r$ at $\theta = 0, \pm\frac{\pi}{2}, \pm\frac{2\pi}{3}, \pi$ and join the points smoothly.

## Solution

**Symmetry.** Replacing $\theta$ by $-\theta$ leaves $\cos\theta$ unchanged, so the curve is symmetric about the polar axis (the $x$-axis). The other tests fail since $\cos(\pi - \theta) = -\cos\theta$ and $\cos(\theta + \pi) = -\cos\theta$ change the equation.

**Key values.** For $\theta \in [-\pi, \pi]$:

| $\theta$ | $0$ | $\pm\frac{\pi}{3}$ | $\pm\frac{\pi}{2}$ | $\pm\frac{2\pi}{3}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- |
| $r$ | $4$ | $3$ | $2$ | $1$ | $0$ |

**Sketch.** Plot the Cartesian points $(4, 0)$, $(0, \pm 2)$ and the pole, then draw a smooth oval through them that starts and ends at the pole: this is a cardioid, the heart-shaped special case of a limaçon. The maximum distance is 4 at $\theta = 0$, and the curve comes to a cusp at the pole in the direction $\theta = \pi$. Draw the upper half for $\theta \in [0, \pi]$ and reflect it across the polar axis for the lower half.
