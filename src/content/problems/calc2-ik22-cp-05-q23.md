---
id: "calc2-ik22-cp-05-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP05 - Koordinat Polar (Kalkulus 2, 12-18 April 2023)"
paper_slug: "calc2-ik22-cp-05"
question_number: 23
question_label: "B3"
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

$$r = 2\cos(4\theta)$$

## Hint

Find the zeros ($\cos 4\theta = 0$) and the maximum points ($|\cos 4\theta| = 1$), test the symmetries, then trace one petal at a time.

## Solution

**Symmetry.** $\cos(-4\theta) = \cos 4\theta$ gives symmetry about the polar axis. $\cos(4\pi - 4\theta) = \cos 4\theta$ gives symmetry about the line $\theta = \frac{\pi}{2}$, and $\cos(4\theta + 4\pi) = \cos 4\theta$ gives symmetry about the pole.

**Zeros and tips.** $r = 0$ when $4\theta = \frac{\pi}{2} + k\pi$, that is $\theta = \frac{\pi}{8} + k\frac{\pi}{4}$. Tips occur when $|\cos 4\theta| = 1$, that is $\theta = k\frac{\pi}{4}$, with distance 2.

**Sketch.** This is an eight-petal rose. From the pole, each interval between consecutive zeros $\left(\frac{\pi}{8}\right)$ carries one half-petal, and consecutive halves join at a tip on the rays $\theta = k\frac{\pi}{4}$. Draw 8 congruent petals of length 2, one every $45^\circ$, starting with the petal along the positive $x$-axis. Every petal starts and ends at the pole, and the whole figure has the symmetry of a square.
