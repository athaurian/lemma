---
id: "calc2-npc-lp-09-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 38
question_label: "B18"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 4\cos 2\theta \qquad \text{dan} \qquad r = 2$$

## Hint

Solve $4\cos 2\theta = 2$ for the intersections. The rose is outside the circle wherever $|4\cos 2\theta| > 2$, which happens in four symmetric sectors.

## Solution

**Intersection points.** $4\cos 2\theta = 2$ gives $\cos 2\theta = \frac{1}{2}$, so $2\theta = \pm\frac{\pi}{3} + 2k\pi$ and $\theta = \pm\frac{\pi}{6} + k\pi$. With $r = 2$ the points are $(\sqrt3, 1)$, $(-\sqrt3, 1)$, $(-\sqrt3, -1)$, $(\sqrt3, -1)$.

**Sketch.** The four-petaled rose $r = 4\cos 2\theta$ with tips at distance $4$ on the coordinate axes, and the circle of radius $2$.

**Area.** In one sector $-\frac{\pi}{6} \le \theta \le \frac{\pi}{6}$ the rose is outside the circle, and there are four such sectors:

$$A = 4\cdot\frac{1}{2}\int_{-\pi/6}^{\pi/6}\left(16\cos^2 2\theta - 4\right) d\theta = 4\int_{0}^{\pi/6}\left(16\cos^2 2\theta - 4\right) d\theta.$$

With $\int(16\cos^2 2\theta - 4)\, d\theta = 4\theta + 2\sin 4\theta$:

$$A = 4\Big[ 4\theta + 2\sin 4\theta \Big]_{0}^{\pi/6} = 4\left(\frac{2\pi}{3} + \sqrt3\right) = \boxed{\frac{8\pi}{3} + 4\sqrt3} \approx 15.306.$$

