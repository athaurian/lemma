---
id: "calc2-ik22-cp-05-q22"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 22
question_label: "B2"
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

$$r = 4\sin(3\theta)$$

## Hint

Find the zeros ($\sin 3\theta = 0$) and the maximum points ($\sin 3\theta = 1$), test the symmetries, then trace one petal at a time.

## Solution

**Symmetry.** Replacing $\theta$ by $\pi - \theta$ gives $\sin(3\pi - 3\theta) = \sin(\pi - 3\theta) = \sin 3\theta$, which proves symmetry about the line $\theta = \frac{\pi}{2}$ (the $y$-axis). Also $r(\theta + \pi) = \sin(3\theta + 3\pi) = -\sin 3\theta$: the point $(r, \theta + \pi)$ equals $(-r, \theta)$, which means a half-turn maps the curve to itself, and the full curve is traced once for $\theta \in [0, \pi]$.

**Zeros and tips.** $r = 0$ when $3\theta = k\pi$, that is $\theta = 0, \frac{\pi}{3}, \frac{2\pi}{3}, \pi$. The tips $r = 4$ occur when $3\theta = \frac{\pi}{2} + 2k\pi$, that is $\theta = \frac{\pi}{6}, \frac{5\pi}{6}, \frac{3\pi}{2}$.

**Sketch.** This is a three-petal rose. Between consecutive zeros the curve grows from the pole to a tip and returns, producing one petal. Draw the petal with tip at $\theta = \frac{\pi}{6}$ (distance 4), then the petal with tip at $\theta = \frac{5\pi}{6}$, then the petal with tip at $\theta = \frac{3\pi}{2}$ (pointing downward). The three petals are evenly spaced, $120^\circ$ apart, and all pass through the pole.
