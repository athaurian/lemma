---
id: "calc2-npc-lp-09-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 37
question_label: "B17"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 3\cos\theta \qquad \text{dan} \qquad r = 1 + \cos\theta$$

## Hint

Equate the radii. The circle $r = 3\cos\theta$ is the outer curve only for $|\theta| \le \frac{\pi}{3}$. Also check the pole, where both curves pass.

## Solution

**Intersection points.** $3\cos\theta = 1+\cos\theta$ gives $\cos\theta = \frac{1}{2}$, so $\theta = \pm\frac{\pi}{3}$ with $r = \frac{3}{2}$. The points are $\left(\frac{3}{4}, \pm\frac{3\sqrt3}{4}\right)$. Both curves also pass through the pole ($r = 3\cos\theta$ at $\theta = \frac{\pi}{2}$, $r = 1+\cos\theta$ at $\theta = \pi$), so $(0,0)$ is an intersection too.

**Sketch.** The circle $r = 3\cos\theta$ of radius $\frac{3}{2}$ centered at $\left(\frac{3}{2},0\right)$, and the cardioid $r = 1+\cos\theta$ with cusp at the origin and tip $(2,0)$.

**Area.** For $|\theta| \le \frac{\pi}{3}$ the circle is outside the cardioid ($3\cos\theta \ge 1+\cos\theta$). Beyond that the circle lies inside. By symmetry,

$$A = 2\cdot\frac{1}{2}\int_{0}^{\pi/3}\left[9\cos^2\theta - (1+\cos\theta)^2\right] d\theta = \int_{0}^{\pi/3}\left(8\cos^2\theta - 2\cos\theta - 1\right) d\theta.$$

Using $\int 8\cos^2\theta\, d\theta = 4\theta + 2\sin 2\theta$:

$$A = \Big[ 4\theta + 2\sin 2\theta - 2\sin\theta - \theta \Big]_{0}^{\pi/3} = \frac{4\pi}{3} + \sqrt3 - \sqrt3 - \frac{\pi}{3} = \boxed{\pi}.$$

