---
id: "calc2-npc-lp-09-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = 2\sin 2\theta \qquad \text{dan} \qquad r = 1$$

## Hint

Solve $2\sin 2\theta = 1$ for the intersections. In each petal of the rose, the circle is the inner boundary only between the two angles where the petal is wider than $1$.

## Solution

**Intersection points.** $2\sin 2\theta = 1$ gives $\sin 2\theta = \frac{1}{2}$, so $2\theta = \frac{\pi}{6} + 2k\pi$ or $2\theta = \frac{5\pi}{6} + 2k\pi$, that is $\theta = \frac{\pi}{12} + k\pi$ or $\theta = \frac{5\pi}{12} + k\pi$, all with $r = 1$. In $[0,2\pi)$ the points are $\left(1, \frac{\pi}{12}\right)$, $\left(1, \frac{5\pi}{12}\right)$, $\left(1, \frac{13\pi}{12}\right)$, $\left(1, \frac{17\pi}{12}\right)$. The circle does not pass through the pole, so there are no others.

**Sketch.** The four-petaled rose $r = 2\sin 2\theta$ with tips at distance $2$ on the diagonals $\theta = \frac{\pi}{4} + \frac{k\pi}{2}$, and the unit circle. In each petal, the overlap is the part of the circle inside the rose.

**Area.** Consider one petal, $0 \le \theta \le \frac{\pi}{2}$. On it $2\sin 2\theta \ge 1$ exactly between the two angles $\frac{\pi}{12}$ and $\frac{5\pi}{12}$. Hence, with four symmetric petals,

$$A = 4\cdot\frac{1}{2}\left[\int_{0}^{\pi/12} 4\sin^2 2\theta \, d\theta + \int_{\pi/12}^{5\pi/12} 1 \, d\theta + \int_{5\pi/12}^{\pi/2} 4\sin^2 2\theta \, d\theta \right].$$

Using $\int 4\sin^2 2\theta \, d\theta = 2\theta - \frac{\sin 4\theta}{2}$:

$$\int_{0}^{\pi/12} 4\sin^2 2\theta \, d\theta = \frac{\pi}{6} - \frac{\sqrt{3}}{4}, \qquad \int_{\pi/12}^{5\pi/12} 1 \, d\theta = \frac{\pi}{3}, \qquad \int_{5\pi/12}^{\pi/2} 4\sin^2 2\theta \, d\theta = \frac{\pi}{6} - \frac{\sqrt{3}}{4}.$$

The bracket is $\frac{2\pi}{3} - \frac{\sqrt{3}}{2}$, so

$$A = 2\left(\frac{2\pi}{3} - \frac{\sqrt{3}}{2}\right) = \boxed{\frac{4\pi}{3} - \sqrt{3}} \approx 2.457.$$

