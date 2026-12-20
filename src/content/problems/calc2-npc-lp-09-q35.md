---
id: "calc2-npc-lp-09-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 3 + 2\cos\theta \qquad \text{dan} \qquad r = 4$$

## Hint

Equate the radii to find where the limaçon crosses the circle. The limaçon is outside the circle only near $\theta = 0$.

## Solution

**Intersection points.** $3+2\cos\theta = 4$ gives $\cos\theta = \frac{1}{2}$, so $\theta = \pm\frac{\pi}{3}$ with $r = 4$. The points are $(2, 2\sqrt3)$ and $(2, -2\sqrt3)$.

**Sketch.** A limaçon without an inner loop (a dimpled oval, since $1 < 3/2 < 2$) with horizontal extent from $r = 1$ at $\theta = \pi$ to $r = 5$ at $\theta = 0$, and the circle of radius $4$. The limaçon sticks out of the circle only around $\theta = 0$.

**Area.** The limaçon is outside the circle exactly for $|\theta| \le \frac{\pi}{3}$, so by symmetry

$$A = 2\cdot\frac{1}{2}\int_{0}^{\pi/3}\left[(3+2\cos\theta)^2 - 16\right] d\theta = \int_{0}^{\pi/3}\left(-7 + 12\cos\theta + 4\cos^2\theta\right) d\theta.$$

Using $\int 4\cos^2\theta\, d\theta = 2\theta + \sin 2\theta$:

$$A = \Big[ -5\theta + 12\sin\theta + \sin 2\theta \Big]_{0}^{\pi/3} = -\frac{5\pi}{3} + 6\sqrt3 + \frac{\sqrt3}{2} = \boxed{\frac{13\sqrt3}{2} - \frac{5\pi}{3}} \approx 6.022.$$

