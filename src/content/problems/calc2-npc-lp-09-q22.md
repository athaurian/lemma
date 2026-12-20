---
id: "calc2-npc-lp-09-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 22
question_label: "B2"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 3\sin\theta \qquad \text{dan} \qquad r = 3\cos\theta$$

## Hint

Equate the radii, and remember that both circles pass through the pole even when the equation gives no equal angle there. For the area, split at the intersection angle $\pi/4$.

## Solution

**Intersection points.** Setting $3\sin\theta = 3\cos\theta$ gives $\tan\theta = 1$, so $\theta = \pi/4$ (also $\theta = 5\pi/4$, which represents the same point) with $r = \frac{3\sqrt{2}}{2}$. Both circles also pass through the pole: $r = 3\sin\theta$ at $\theta = 0,\pi$ and $r = 3\cos\theta$ at $\theta = \pm\pi/2$. In Cartesian coordinates the intersections are $(0,0)$ and $\left(\frac{3}{2}, \frac{3}{2}\right)$.

**Sketch.** Two circles of radius $\frac{3}{2}$, centered at $\left(0, \frac{3}{2}\right)$ and $\left(\frac{3}{2}, 0\right)$, crossing at the origin and at $\left(\frac{3}{2}, \frac{3}{2}\right)$.

**Area.** For $0 \le \theta \le \pi/4$ we have $3\sin\theta \le 3\cos\theta$, so the inner boundary is $r = 3\sin\theta$. After that the roles swap:

$$A = \frac{1}{2}\int_{0}^{\pi/4} 9\sin^2\theta \, d\theta + \frac{1}{2}\int_{\pi/4}^{\pi/2} 9\cos^2\theta \, d\theta = 9\int_{0}^{\pi/4} \sin^2\theta \, d\theta,$$

where the two integrals are equal by symmetry. Thus

$$A = 9\left[ \frac{\theta}{2} - \frac{\sin 2\theta}{4} \right]_{0}^{\pi/4} = 9\left(\frac{\pi}{8} - \frac{1}{4}\right) = \boxed{\frac{9\pi}{8} - \frac{9}{4}} \approx 1.284.$$

