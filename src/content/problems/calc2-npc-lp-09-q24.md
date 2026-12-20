---
id: "calc2-npc-lp-09-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 1 + \cos\theta \qquad \text{dan} \qquad r = 1$$

## Hint

Equate the radii to find where the cardioid crosses the circle. Between those angles decide which curve is closer to the pole.

## Solution

**Intersection points.** $1 + \cos\theta = 1$ gives $\cos\theta = 0$, so $\theta = \pm\frac{\pi}{2}$ with $r = 1$. The points are $(0,1)$ and $(0,-1)$.

**Sketch.** The unit circle centered at the origin, and the cardioid $r = 1+\cos\theta$ with cusp at the origin and tip at $(2,0)$, which bulges to the right.

**Area.** For $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$ the cardioid lies outside the circle ($1+\cos\theta \ge 1$), so the common region is bounded by $r = 1$. On the remaining angles it is bounded by the cardioid. Hence

$$A = \frac{1}{2}\int_{-\pi/2}^{\pi/2} 1\, d\theta + \frac{1}{2}\int_{\pi/2}^{3\pi/2} (1+\cos\theta)^2 \, d\theta.$$

The second integrand is $\frac{3}{2} + 2\cos\theta + \frac{1}{2}\cos 2\theta$, so

$$\frac{1}{2}\int_{\pi/2}^{3\pi/2} (1+\cos\theta)^2 \, d\theta = \frac{1}{2}\left[ \frac{3\theta}{2} + 2\sin\theta + \frac{\sin 2\theta}{4} \right]_{\pi/2}^{3\pi/2} = \frac{1}{2}\left(\frac{3\pi}{2} - 4\right).$$

Adding the half-disk:

$$A = \frac{\pi}{2} + \frac{3\pi}{4} - 2 = \boxed{\frac{5\pi}{4} - 2} \approx 1.927.$$

