---
id: "calc2-npc-lp-09-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 40
question_label: "B20"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r = 2\sin 2\theta \qquad \text{dan} \qquad r = 1$$

## Hint

These are the curves of Bagian B no. 9, but now the required region is the part of the rose outside the circle. In one petal that is the middle band where $2\sin 2\theta \ge 1$.

## Solution

**Intersection points.** As for the same pair in no. 9: $2\sin 2\theta = 1$ gives $\theta = \frac{\pi}{12} + k\pi$ or $\theta = \frac{5\pi}{12} + k\pi$, with $r = 1$. The points are $\left(1, \frac{\pi}{12}\right)$, $\left(1, \frac{5\pi}{12}\right)$, $\left(1, \frac{13\pi}{12}\right)$, $\left(1, \frac{17\pi}{12}\right)$.

**Sketch.** The four-petaled rose $r = 2\sin 2\theta$ with tips at distance $2$ on the diagonals, and the unit circle. The region asked for is the part of each petal outside the circle: a band around each petal tip between the circle arc and the petal boundary.

**Area.** In one petal $0 \le \theta \le \frac{\pi}{2}$ the rose is outside the circle exactly when $2\sin 2\theta \ge 1$, that is $\frac{\pi}{12} \le \theta \le \frac{5\pi}{12}$. Hence

$$A = 4\cdot\frac{1}{2}\int_{\pi/12}^{5\pi/12}\left(4\sin^2 2\theta - 1\right) d\theta = 2\left[ \theta - \frac{\sin 4\theta}{2} \right]_{\pi/12}^{5\pi/12}.$$

At $\theta = \frac{5\pi}{12}$ the bracket is $\frac{5\pi}{12} + \frac{\sqrt3}{4}$, and at $\theta = \frac{\pi}{12}$ it is $\frac{\pi}{12} - \frac{\sqrt3}{4}$. Therefore

$$A = 2\left(\frac{\pi}{3} + \frac{\sqrt3}{2}\right) = \boxed{\frac{2\pi}{3} + \sqrt3} \approx 3.826.$$

Equivalently, it is the total area of the rose $2\pi$ minus the common area $\frac{4\pi}{3} - \sqrt3$ of no. 9.

