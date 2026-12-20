---
id: "calc2-ik22-cp-05-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 28
question_label: "B8"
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

$$r = 2 - 3\sin(\theta)$$

## Hint

Apply the three standard tests. Since $|{-3}| > 2$, expect an inner loop, and find where $r = 0$.

## Solution

**Test 1, polar axis.** Replace $\theta$ by $-\theta$: $r = 2 + 3\sin\theta$, not the same. Replace $(r, \theta)$ by $(-r, \pi - \theta)$: $-r = 2 - 3\sin\theta$, also not the same. No symmetry about the polar axis.

**Test 2, line $\theta = \frac{\pi}{2}$.** Replace $\theta$ by $\pi - \theta$: $r = 2 - 3\sin(\pi - \theta) = 2 - 3\sin\theta$, unchanged. The curve is symmetric about the vertical line $\theta = \frac{\pi}{2}$.

**Test 3, pole.** Replace $\theta$ by $\theta + \pi$: $r = 2 + 3\sin\theta$, not the same. Replace $r$ by $-r$: $-r = 2 - 3\sin\theta$, not the same. No symmetry about the pole.

**Sketch.** $r = 0$ when $\sin\theta = \frac{2}{3}$, at $\theta \approx 41.8^\circ$ and $138.2^\circ$. Key points: $(2, 0)$ and $(-2, 0)$ at $\theta = 0$ and $\pi$, $(0, -5)$ at $\theta = -\frac{\pi}{2}$, and $(0, -1)$ at $\theta = \frac{\pi}{2}$. For $\theta$ between the two zeros $r < 0$, which traces the small inner loop through $(0, -1)$. Draw the large oval through the pole, $(2,0)$, $(0,-5)$, $(-2,0)$, and the inner loop from the pole down to $(0,-1)$ and back. This is a limaçon with an inner loop.
