---
id: "calc2-ik22-cp-05-q27"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 27
question_label: "B7"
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

Cek kesimetrisan persamaan polar berikut kemudian sketsakan.

$$r = 2\sin(\theta)$$

## Hint

Apply the three standard tests, then convert to Cartesian by multiplying by $r$.

## Solution

**Test 1, polar axis.** Replace $\theta$ by $-\theta$: $r = -2\sin\theta$, not the same equation. Replace $(r, \theta)$ by $(-r, \pi - \theta)$: $-r = 2\sin\theta$, also not the same. No symmetry about the polar axis.

**Test 2, line $\theta = \frac{\pi}{2}$.** Replace $\theta$ by $\pi - \theta$: $r = 2\sin(\pi - \theta) = 2\sin\theta$, unchanged. The curve is symmetric about the vertical line $\theta = \frac{\pi}{2}$.

**Test 3, pole.** Replace $\theta$ by $\theta + \pi$: $r = -2\sin\theta$, not the same. Replace $r$ by $-r$: $-r = 2\sin\theta$, not the same. No symmetry about the pole.

**Sketch.** Multiply by $r$: $r^{2} = 2r\sin\theta$, that is $x^{2} + y^{2} = 2y$, or $x^{2} + (y - 1)^{2} = 1$. The curve is the circle of radius 1 centered at $(0, 1)$. It passes through the pole, reaches $(0, 2)$ at $\theta = \frac{\pi}{2}$, and $\left(\pm 1, 1\right)$ at $\theta = \pm\frac{\pi}{4}$ and $\theta = \pm\frac{3\pi}{4}$.
