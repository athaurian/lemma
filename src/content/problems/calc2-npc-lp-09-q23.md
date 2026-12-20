---
id: "calc2-npc-lp-09-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 23
question_label: "B3"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 3\sin\theta \qquad \text{dan} \qquad r = \sin\theta$$

## Hint

The two curves only meet at the pole. The region inside both curves is simply the interior of the smaller circle.

## Solution

**Intersection points.** $3\sin\theta = \sin\theta$ gives $\sin\theta = 0$, that is $\theta = 0$ or $\theta = \pi$ and $r = 0$. The only intersection is the pole $(0,0)$: the circles are internally tangent there.

**Sketch.** $r = 3\sin\theta$ is the circle of radius $\frac{3}{2}$ centered at $\left(0,\frac{3}{2}\right)$. The curve $r = \sin\theta$ is the circle of radius $\frac{1}{2}$ centered at $\left(0,\frac{1}{2}\right)$, which lies inside the first and touches it at the origin.

**Area.** The region inside both curves is the smaller disk:

$$A = \frac{1}{2}\int_{0}^{\pi} \sin^2\theta \, d\theta = \frac{1}{2}\cdot\frac{\pi}{2} = \boxed{\frac{\pi}{4}}.$$

