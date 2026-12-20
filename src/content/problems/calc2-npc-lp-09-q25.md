---
id: "calc2-npc-lp-09-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 25
question_label: "B5"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 2 \qquad \text{dan} \qquad r = 2 - 2\cos\theta$$

## Hint

Equate the radii, then split the angular range where the cardioid is inside the circle from the range where the circle is inside the cardioid.

## Solution

**Intersection points.** $2 - 2\cos\theta = 2$ gives $\cos\theta = 0$, so $\theta = \pm\frac{\pi}{2}$ with $r = 2$. The points are $(0,2)$ and $(0,-2)$.

**Sketch.** The circle of radius $2$ centered at the origin, and the cardioid $r = 2-2\cos\theta$ with cusp at the origin and tip at $(-4,0)$, lying to the left.

**Area.** For $|\theta| \le \frac{\pi}{2}$ the cardioid is inside the circle ($2-2\cos\theta \le 2$), and outside that range the circle is inside the cardioid. Thus

$$A = \frac{1}{2}\int_{-\pi/2}^{\pi/2} (2-2\cos\theta)^2 \, d\theta + \frac{1}{2}\int_{\pi/2}^{3\pi/2} 2^2 \, d\theta.$$

The first integrand is $6 - 8\cos\theta + 2\cos 2\theta$, so

$$\frac{1}{2}\int_{-\pi/2}^{\pi/2} (2-2\cos\theta)^2 \, d\theta = \frac{1}{2}\Big[ 6\theta - 8\sin\theta + \sin 2\theta \Big]_{-\pi/2}^{\pi/2} = \frac{1}{2}(6\pi - 16) = 3\pi - 8,$$

and the second integral contributes $2\pi$. Therefore

$$A = 3\pi - 8 + 2\pi = \boxed{5\pi - 8} \approx 7.708.$$

