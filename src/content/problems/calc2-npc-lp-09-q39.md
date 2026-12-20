---
id: "calc2-npc-lp-09-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 39
question_label: "B19"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kurva pertama namun di luar kurva kedua.

$$r^2 = 8\cos 2\theta \qquad \text{dan} \qquad r = 2$$

## Hint

Solve $8\cos 2\theta = 4$. The lemniscate is outside the circle exactly where $8\cos 2\theta > 4$, a symmetric pair of sectors in each lobe.

## Solution

**Intersection points.** $8\cos 2\theta = 4$ gives $\cos 2\theta = \frac{1}{2}$, so $\theta = \pm\frac{\pi}{6} + k\pi$ with $r = 2$. The points are $(\sqrt3, 1)$, $(-\sqrt3, 1)$, $(-\sqrt3, -1)$, $(\sqrt3, -1)$.

**Sketch.** The two-petaled lemniscate $r^2 = 8\cos 2\theta$ along the polar axis with tips at $(\pm 2\sqrt2, 0)$, and the circle of radius $2$. The lemniscate is outside the circle near its tips.

**Area.** The lemniscate is outside the circle when $8\cos 2\theta > 4$, that is $|\theta| \le \frac{\pi}{6}$ (in the right lobe) and symmetrically in the left lobe:

$$A = 2\cdot\frac{1}{2}\int_{-\pi/6}^{\pi/6}\left(8\cos 2\theta - 4\right) d\theta = \int_{-\pi/6}^{\pi/6}\left(8\cos 2\theta - 4\right) d\theta = \Big[ 4\sin 2\theta - 4\theta \Big]_{-\pi/6}^{\pi/6}.$$

Hence

$$A = \left(2\sqrt3 - \frac{2\pi}{3}\right) - \left(-2\sqrt3 + \frac{2\pi}{3}\right) = \boxed{4\sqrt3 - \frac{4\pi}{3}} \approx 2.739.$$

