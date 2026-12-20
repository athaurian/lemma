---
id: "calc2-npc-lp-09-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 34
question_label: "B14"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 3 \qquad \text{dan} \qquad r = 2 + 2\sin\theta$$

## Hint

Equate the radii. The circle is the outer curve only where the cardioid is smaller than $3$, that is where $\sin\theta \le \frac{1}{2}$.

## Solution

**Intersection points.** $2+2\sin\theta = 3$ gives $\sin\theta = \frac{1}{2}$, so $\theta = \frac{\pi}{6}$ or $\frac{5\pi}{6}$ with $r = 3$. The points are $\left(\frac{3\sqrt3}{2}, \frac{3}{2}\right)$ and $\left(-\frac{3\sqrt3}{2}, \frac{3}{2}\right)$.

**Sketch.** The circle of radius $3$ centered at the origin, and the cardioid $r = 2+2\sin\theta$ with cusp at the origin and tip $(0,4)$, opening upward. The cardioid pokes out of the circle near the top.

**Area.** The circle is outside the cardioid when $2+2\sin\theta \le 3$, that is $\sin\theta \le \frac{1}{2}$, which is the interval $\frac{5\pi}{6} \le \theta \le \frac{13\pi}{6}$ of length $\frac{4\pi}{3}$. There

$$9 - (2+2\sin\theta)^2 = 3 - 8\sin\theta + 2\cos 2\theta,$$

so

$$A = \frac{1}{2}\int_{5\pi/6}^{13\pi/6}\left[9 - (2+2\sin\theta)^2\right] d\theta = \frac{1}{2}\Big[ 3\theta + 8\cos\theta + \sin 2\theta \Big]_{5\pi/6}^{13\pi/6}.$$

At $\theta = \frac{13\pi}{6}$: $\frac{13\pi}{2} + \frac{9\sqrt3}{2}$. At $\theta = \frac{5\pi}{6}$: $\frac{5\pi}{2} - \frac{9\sqrt3}{2}$.

Subtracting and halving,

$$A = \frac{1}{2}\left(4\pi + 9\sqrt3\right) = \boxed{2\pi + \frac{9\sqrt3}{2}} \approx 14.077.$$

