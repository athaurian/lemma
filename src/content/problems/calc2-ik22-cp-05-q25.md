---
id: "calc2-ik22-cp-05-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 25
question_label: "B5"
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

$$r^{2} = 9\sin(2\theta)$$

## Hint

The curve exists only where $\sin 2\theta \ge 0$. Find that range, test the symmetries, and locate the maximum $|r|$.

## Solution

**Domain.** Since $r^{2} \ge 0$, the curve exists only when $\sin 2\theta \ge 0$, that is $2\theta \in [0, \pi]$ or $[2\pi, 3\pi]$ modulo $2\pi$. Hence $\theta \in \left[0, \frac{\pi}{2}\right] \cup \left[\pi, \frac{3\pi}{2}\right]$.

**Symmetry.** $r^{2}(\theta + \pi) = 9\sin(2\theta + 2\pi) = 9\sin 2\theta$, so the curve is symmetric about the pole. Also $r^{2}\left(\frac{\pi}{2} - \theta\right) = 9\sin(\pi - 2\theta) = 9\sin 2\theta$, which gives symmetry about the line $\theta = \frac{\pi}{4}$.

**Key values.** $r = 0$ at $\theta = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$, and $|r|$ is largest when $\sin 2\theta = 1$, that is at $\theta = \frac{\pi}{4}$ and $\theta = \frac{5\pi}{4}$, where $|r| = 3$.

**Sketch.** This is a lemniscate: a figure-eight through the pole with one loop in the first quadrant and one in the third quadrant, each loop lying along the line $y = x$ and reaching 3 units from the pole at $\theta = \frac{\pi}{4}$ and $\theta = \frac{5\pi}{4}$. Draw the first loop for $\theta \in \left[0, \frac{\pi}{2}\right]$ with $r = 3\sqrt{\sin 2\theta}$, then repeat it across the pole.
