---
id: "calc2-npc-lp-09-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 4\sin\theta \qquad \text{dan} \qquad r = 2$$

## Hint

Both curves are circles. Inside the first and outside the second means the radial band $2 < r < 4\sin\theta$, which exists only where $4\sin\theta > 2$.

## Solution

**Intersection points.** $4\sin\theta = 2$ gives $\sin\theta = \frac{1}{2}$, so $\theta = \frac{\pi}{6}$ or $\theta = \frac{5\pi}{6}$, with $r = 2$. The points are $(\sqrt{3}, 1)$ and $(-\sqrt{3}, 1)$.

**Sketch.** $r = 4\sin\theta$ is the circle of radius $2$ centered at $(0,2)$, and $r = 2$ is the circle of radius $2$ centered at the origin. They meet at the points above.

**Area.** The band exists for $\frac{\pi}{6} \le \theta \le \frac{5\pi}{6}$:

$$A = \frac{1}{2}\int_{\pi/6}^{5\pi/6} \left(16\sin^2\theta - 4\right) d\theta.$$

Using $\int 16\sin^2\theta\, d\theta = 8\theta - 4\sin 2\theta$:

$$A = \Big[ 4\theta - 2\sin 2\theta - 2\theta \Big]_{\pi/6}^{5\pi/6} = \Big[ 2\theta - 2\sin 2\theta \Big]_{\pi/6}^{5\pi/6} = \frac{4\pi}{3} - 2\left(-\frac{\sqrt3}{2} - \frac{\sqrt3}{2}\right) = \boxed{\frac{4\pi}{3} + 2\sqrt3} \approx 7.653.$$

