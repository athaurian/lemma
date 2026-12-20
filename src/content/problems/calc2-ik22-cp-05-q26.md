---
id: "calc2-ik22-cp-05-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 26
question_label: "B6"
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

$$r = 3 + \sin(\theta)$$

## Hint

Apply the three standard tests: replace $\theta$ by $-\theta$, by $\pi - \theta$, and by $\theta + \pi$ (or replace $r$ by $-r$). A test that returns the same equation proves that symmetry.

## Solution

**Test 1, polar axis.** Replace $\theta$ by $-\theta$: $r = 3 - \sin\theta$, not the same equation. Replace $(r, \theta)$ by $(-r, \pi - \theta)$: $-r = 3 + \sin\theta$, also not the same. No symmetry about the polar axis.

**Test 2, line $\theta = \frac{\pi}{2}$.** Replace $\theta$ by $\pi - \theta$: $r = 3 + \sin(\pi - \theta) = 3 + \sin\theta$, unchanged. The curve is symmetric about the vertical line $\theta = \frac{\pi}{2}$.

**Test 3, pole.** Replace $\theta$ by $\theta + \pi$: $r = 3 - \sin\theta$, not the same. Replace $r$ by $-r$: $-r = 3 + \sin\theta$, not the same. No symmetry about the pole.

**Sketch.** Key points: $(3, 0)$ at $\theta = 0$, $(-3, 0)$ at $\theta = \pi$, $(0, 4)$ at $\theta = \frac{\pi}{2}$, $(0, 2)$ at $\theta = -\frac{\pi}{2}$. Since $2 \le r \le 4$, the curve is a closed oval that contains the pole and is slightly egg-shaped, higher than it is wide. Draw the right half and reflect it across the vertical axis.
