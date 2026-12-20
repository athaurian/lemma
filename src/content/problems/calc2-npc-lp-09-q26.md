---
id: "calc2-npc-lp-09-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 26
question_label: "B6"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 1 + \sin\theta \qquad \text{dan} \qquad r = 1 - \sin\theta$$

## Hint

Equate the radii, but remember that both cardioids also pass through the pole. For the area, notice that the two curves are mirror images across the polar axis, so it suffices to integrate one half.

## Solution

**Intersection points.** $1+\sin\theta = 1-\sin\theta$ gives $\sin\theta = 0$, so $\theta = 0$ with $r = 1$ (the point $(1,0)$) and $\theta = \pi$ with $r = 1$ (the point $(-1,0)$). In addition both curves pass through the pole: $r = 1+\sin\theta$ at $\theta = 3\pi/2$ and $r = 1-\sin\theta$ at $\theta = \pi/2$.

**Sketch.** Two cardioids, mirror images across the polar axis: $r = 1+\sin\theta$ opens upward (tip at $(0,2)$) and $r = 1-\sin\theta$ opens downward (tip at $(0,-2)$), both with cusp at the origin. Their common region is symmetric about both axes and is pinched at the pole.

**Area.** For $0 \le \theta \le \pi$ we have $\sin\theta \ge 0$, so the inner boundary is $r = 1-\sin\theta$. On the other half the roles are exchanged. By symmetry about the polar axis,

$$A = \frac{1}{2}\int_{0}^{\pi} (1-\sin\theta)^2 \, d\theta + \frac{1}{2}\int_{\pi}^{2\pi} (1+\sin\theta)^2 \, d\theta = \int_{0}^{\pi} (1-\sin\theta)^2 \, d\theta.$$

Since $(1-\sin\theta)^2 = \frac{3}{2} - 2\sin\theta - \frac{1}{2}\cos 2\theta$,

$$A = \left[ \frac{3\theta}{2} + 2\cos\theta - \frac{\sin 2\theta}{4} \right]_{0}^{\pi} = \left(\frac{3\pi}{2} - 2\right) - 2 = \boxed{\frac{3\pi}{2} - 4} \approx 0.712.$$

