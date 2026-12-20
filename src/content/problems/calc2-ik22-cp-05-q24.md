---
id: "calc2-ik22-cp-05-q24"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 24
question_label: "B4"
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
  - "Academic year and term inferred from the printed date (12-18 April 2023) as 2022/2023 Even."
---

## Problem

Sketsakan kurva dari persamaan polar berikut.

$$r = 1 - 2\sin(\theta)$$

## Hint

Here $|{-2}| > 1$: expect an inner loop. Find where $r = 0$ and where $r < 0$, test the symmetries, and plot $r$ at the quadrant angles.

## Solution

**Symmetry.** $\sin(\pi - \theta) = \sin\theta$, so the curve is symmetric about the line $\theta = \frac{\pi}{2}$ (the $y$-axis). The other two tests fail.

**Key values.**

| $\theta$ | $-\frac{\pi}{2}$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{2}$ | $\frac{5\pi}{6}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- | --- |
| $r$ | $3$ | $1$ | $0$ | $-1$ | $0$ | $1$ |

For $\theta \in \left(\frac{\pi}{6}, \frac{5\pi}{6}\right)$ the radius is negative, which places the points in the opposite direction and traces the small inner loop, which passes through $(0, -1)$ at $\theta = \frac{\pi}{2}$.

**Sketch.** Plot the outer oval through $(1, 0)$, $(0, 3)$, $(-1, 0)$ with the pole on its boundary, then add the inner loop starting and ending at the pole and reaching down to $(0, -1)$. This is a limaçon with an inner loop.
