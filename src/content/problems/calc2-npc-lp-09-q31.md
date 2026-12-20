---
id: "calc2-npc-lp-09-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 2 + 2\cos\theta \qquad \text{dan} \qquad r = 2$$

## Hint

Equate the radii. The cardioid is the outer curve only for the angles where $2+2\cos\theta \ge 2$.

## Solution

**Intersection points.** $2+2\cos\theta = 2$ gives $\cos\theta = 0$, so $\theta = \pm\frac{\pi}{2}$ with $r = 2$. The points are $(0,2)$ and $(0,-2)$.

**Sketch.** The cardioid $r = 2+2\cos\theta$ with cusp at the origin and tip $(4,0)$, and the circle of radius $2$ centered at the origin. The cardioid covers the circle except on the left, and sticks out to the right.

**Area.** The cardioid is outside the circle exactly when $2+2\cos\theta \ge 2$, that is $|\theta| \le \frac{\pi}{2}$. By symmetry,

$$A = 2\cdot\frac{1}{2}\int_{0}^{\pi/2}\left[(2+2\cos\theta)^2 - 4\right] d\theta = \int_{0}^{\pi/2}\left(8\cos\theta + 4\cos^2\theta\right) d\theta.$$

Since $\int_0^{\pi/2} 8\cos\theta\, d\theta = 8$ and $\int_0^{\pi/2} 4\cos^2\theta\, d\theta = \pi$,

$$A = \boxed{8 + \pi} \approx 11.142.$$

