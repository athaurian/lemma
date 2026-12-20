---
id: "calc2-npc-lp-09-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 36
question_label: "B16"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 1 + \sin\theta \qquad \text{dan} \qquad r = \frac{3}{2}$$

## Hint

Equate the radii. The cardioid is outside the circle only on the arc where $1+\sin\theta \ge \frac{3}{2}$, that is $\sin\theta \ge \frac{1}{2}$.

## Solution

**Intersection points.** $1+\sin\theta = \frac{3}{2}$ gives $\sin\theta = \frac{1}{2}$, so $\theta = \frac{\pi}{6}$ or $\theta = \frac{5\pi}{6}$ with $r = \frac{3}{2}$. The points are $\left(\frac{3\sqrt3}{4}, \frac{3}{4}\right)$ and $\left(-\frac{3\sqrt3}{4}, \frac{3}{4}\right)$.

**Sketch.** The cardioid $r = 1+\sin\theta$ (cusp at the origin, tip $(0,2)$, opening upward) and the circle of radius $\frac{3}{2}$ centered at the origin. The cardioid sticks out of the circle only near the top.

**Area.** The cardioid is outside the circle for $\frac{\pi}{6} \le \theta \le \frac{5\pi}{6}$. There

$$(1+\sin\theta)^2 - \frac{9}{4} = -\frac{3}{4} + 2\sin\theta - \frac{1}{2}\cos 2\theta,$$

so

$$A = \frac{1}{2}\int_{\pi/6}^{5\pi/6}\left[(1+\sin\theta)^2 - \frac{9}{4}\right] d\theta = \frac{1}{2}\left[ -\frac{3\theta}{4} - 2\cos\theta - \frac{\sin 2\theta}{4} \right]_{\pi/6}^{5\pi/6}.$$

At $\theta = \frac{5\pi}{6}$: $-\frac{5\pi}{8} + \frac{9\sqrt3}{8}$. At $\theta = \frac{\pi}{6}$: $-\frac{\pi}{8} - \frac{9\sqrt3}{8}$.

Subtracting and halving,

$$A = \frac{1}{2}\left(-\frac{\pi}{2} + \frac{9\sqrt3}{4}\right) = \boxed{\frac{9\sqrt3}{8} - \frac{\pi}{4}} \approx 1.163.$$

