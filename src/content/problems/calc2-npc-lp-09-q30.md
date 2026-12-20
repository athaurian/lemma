---
id: "calc2-npc-lp-09-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 30
question_label: "B10"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan titik potong dari kedua kurva, buatlah sketsa grafiknya, dan hitung luas daerah yang berada di dalam kedua kurva.

$$r = \cos 2\theta \qquad \text{dan} \qquad r = \sin 2\theta$$

## Hint

Solve $\cos 2\theta = \sin 2\theta$, and note that both roses also pass through the pole. For the area, the inner radius is $\min(|\cos 2\theta|, |\sin 2\theta|)$. Use its period $\frac{\pi}{2}$.

## Solution

**Intersection points.** $\cos 2\theta = \sin 2\theta$ gives $\tan 2\theta = 1$, so $2\theta = \frac{\pi}{4} + k\pi$ and $\theta = \frac{\pi}{8} + \frac{k\pi}{2}$, $k = 0,1,2,3$, with $r = \pm\frac{\sqrt{2}}{2}$. The points are

$$\left(\frac{\sqrt2}{2}, \frac{\pi}{8}\right), \left(-\frac{\sqrt2}{2}, \frac{5\pi}{8}\right), \left(\frac{\sqrt2}{2}, \frac{9\pi}{8}\right), \left(-\frac{\sqrt2}{2}, \frac{13\pi}{8}\right).$$

Both roses also pass through the pole, so $(0,0)$ is an intersection as well.

**Sketch.** Two four-petaled roses rotated by $\frac{\pi}{4}$ relative to each other. The common region consists of eight small lobes, one around each ray $\theta = \frac{\pi}{8} + \frac{k\pi}{4}$.

**Area.** For each angle the inner radius satisfies $r^2 \le \min(\cos^2 2\theta, \sin^2 2\theta)$. This minimum has period $\frac{\pi}{2}$, so

$$A = \frac{1}{2}\int_{0}^{2\pi} \min(\cos^2 2\theta, \sin^2 2\theta)\, d\theta = 2\int_{0}^{\pi/2} \min(\cos^2 2\theta, \sin^2 2\theta)\, d\theta.$$

On $0 \le \theta \le \frac{\pi}{2}$ the minimum is $\sin^2 2\theta$ for $\theta \le \frac{\pi}{8}$, then $\cos^2 2\theta$ up to $\frac{\pi}{4}$, and the pattern repeats. Hence

$$\int_{0}^{\pi/2} \min(\cos^2 2\theta, \sin^2 2\theta)\, d\theta = 2\left[ \int_{0}^{\pi/8} \sin^2 2\theta \, d\theta + \int_{\pi/8}^{\pi/4} \cos^2 2\theta \, d\theta \right] = 2\left(\frac{\pi}{8} - \frac{1}{4}\right),$$

because each integral equals $\frac{\pi}{16} - \frac{1}{8}$. Thus

$$A = 2\cdot 2\left(\frac{\pi}{8} - \frac{1}{4}\right) = \boxed{\frac{\pi}{2} - 1} \approx 0.571.$$

