---
id: "calc2-npc-lp-09-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 2 \qquad \text{dan} \qquad r = 4\cos\theta$$

## Hint

Equate the two radii to get the intersection angles, then integrate $\frac{1}{2}r^2$ from the angle where the inner boundary switches from one curve to the other.

## Solution

**Intersection points.** Setting the radii equal:

$$4\cos\theta = 2 \implies \cos\theta = \frac{1}{2} \implies \theta = \pm\frac{\pi}{3},$$

with $r = 2$ at both angles. The points are $\left(2, \frac{\pi}{3}\right)$ and $\left(2, -\frac{\pi}{3}\right)$ in polar coordinates, that is $(1, \sqrt{3})$ and $(1, -\sqrt{3})$ in Cartesian coordinates. The circle $r = 2$ does not pass through the pole, so there are no other intersections.

**Sketch.** Two circles of radius $2$: one centered at the origin, the other centered at $(2,0)$. They meet at the points above and overlap in a lens around $(1,0)$.

**Area.** By symmetry about the polar axis, the common region is bounded by $r = 2$ for $|\theta| \le \pi/3$ (where $2 \le 4\cos\theta$) and by $r = 4\cos\theta$ for $\pi/3 \le |\theta| \le \pi/2$. Hence

$$A = 2\left[\frac{1}{2}\int_{0}^{\pi/3} 2^2 \, d\theta + \frac{1}{2}\int_{\pi/3}^{\pi/2} (4\cos\theta)^2 \, d\theta\right] = \int_{0}^{\pi/3} 4\, d\theta + \int_{\pi/3}^{\pi/2} 16\cos^2\theta \, d\theta.$$

Now

$$\int_{\pi/3}^{\pi/2} 16\cos^2\theta \, d\theta = \Big[ 8\theta + 4\sin 2\theta \Big]_{\pi/3}^{\pi/2} = 4\pi - \left(\frac{8\pi}{3} + 2\sqrt{3}\right),$$

so

$$A = \frac{4\pi}{3} + \frac{4\pi}{3} - 2\sqrt{3} = \boxed{\frac{8\pi}{3} - 2\sqrt{3}} \approx 4.913.$$

