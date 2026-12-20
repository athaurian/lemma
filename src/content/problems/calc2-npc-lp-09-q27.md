---
id: "calc2-npc-lp-09-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 2 + 2\cos\theta \qquad \text{dan} \qquad r = 2\sin\theta$$

## Hint

Squaring the equation $1+\cos\theta = \sin\theta$ may introduce extraneous solutions, so check each candidate in the original equation. For the area, split at $\theta = \pi/2$.

## Solution

**Intersection points.** $2 + 2\cos\theta = 2\sin\theta$ is $1+\cos\theta = \sin\theta$. Squaring: $(1+\cos\theta)^2 = 1-\cos^2\theta$, so $2\cos^2\theta + 2\cos\theta = 0$, that is $\cos\theta(1+\cos\theta) = 0$. Candidates are $\theta = \pi/2$, $\theta = 3\pi/2$ and $\theta = \pi$. Checking:

- $\theta = \pi/2$: $1+0 = 1 = \sin\frac{\pi}{2}$, valid, $r = 2$, point $(0,2)$.
- $\theta = 3\pi/2$: $1+0 = 1 \ne -1$, extraneous.
- $\theta = \pi$: $1-1 = 0 = \sin\pi$, valid, $r = 0$, the pole.

So the curves meet at $(0,2)$ and $(0,0)$.

**Sketch.** The cardioid $r = 2+2\cos\theta$ with cusp at the origin and tip $(4,0)$, and the circle $r = 2\sin\theta$ of radius $1$ centered at $(0,1)$, tangent to the polar axis at the origin.

**Area.** For $0 \le \theta \le \pi/2$ the circle is the inner boundary ($2\sin\theta \le 2+2\cos\theta$), and for $\pi/2 \le \theta \le \pi$ the cardioid is:

$$A = \frac{1}{2}\int_{0}^{\pi/2} 4\sin^2\theta \, d\theta + \frac{1}{2}\int_{\pi/2}^{\pi} (2+2\cos\theta)^2 \, d\theta.$$

The first is $\frac{\pi}{2}$. For the second, $(2+2\cos\theta)^2 = 6 + 8\cos\theta + 2\cos 2\theta$, so

$$\frac{1}{2}\int_{\pi/2}^{\pi} (2+2\cos\theta)^2 \, d\theta = \frac{1}{2}\Big[ 6\theta + 8\sin\theta + \sin 2\theta \Big]_{\pi/2}^{\pi} = \frac{1}{2}(3\pi - 8) = \frac{3\pi}{2} - 4.$$

Therefore

$$A = \frac{\pi}{2} + \frac{3\pi}{2} - 4 = \boxed{2\pi - 4} \approx 2.283.$$

