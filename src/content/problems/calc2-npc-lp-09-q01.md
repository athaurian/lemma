---
id: "calc2-npc-lp-09-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP09 - Kalkulus Pada Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan persamaan $r = f(\theta)$.

a. sketsakan kurva

b. tentukan luas daerah didalam loop besar / kecil (sesuai keterangan soal)

$$r = 1 + 2\sin\theta, \qquad \text{loop kecil}$$

## Hint

The small loop is the inner loop, traced while $r < 0$. Find where $r = 0$ and integrate $\frac{1}{2}r^2$ over that interval.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the $y$-axis. It passes through $(1,0)$ at $\theta = 0$ and $(-1,0)$ at $\theta = \pi$, and the outer loop reaches $(0,3)$ at $\theta = \pi/2$. The inner loop is traced for $7\pi/6 \le \theta \le 11\pi/6$ and reaches $(0,1)$ at $\theta = 3\pi/2$, where $r = -1$.

**(b) Area.** The loop closes where $r = 0$:

$$1 + 2\sin\theta = 0 \implies \sin\theta = -\frac{1}{2} \implies \theta = \frac{7\pi}{6}, \frac{11\pi}{6}.$$

Between these angles $r \le 0$, so the inner loop is traced exactly once:

$$A = \frac{1}{2}\int_{7\pi/6}^{11\pi/6} (1 + 2\sin\theta)^2 \, d\theta.$$

Expand and linearize with $\sin^2\theta = \frac{1-\cos 2\theta}{2}$:

$$(1 + 2\sin\theta)^2 = 1 + 4\sin\theta + 4\sin^2\theta = 3 + 4\sin\theta - 2\cos 2\theta.$$

Hence

$$A = \frac{1}{2}\Big[ 3\theta - 4\cos\theta - \sin 2\theta \Big]_{7\pi/6}^{11\pi/6}.$$

At $\theta = 11\pi/6$ the bracket is $\frac{11\pi}{2} - 2\sqrt{3} + \frac{\sqrt{3}}{2}$, and at $\theta = 7\pi/6$ it is $\frac{7\pi}{2} + 2\sqrt{3} - \frac{\sqrt{3}}{2}$. Subtracting,

$$A = \frac{1}{2}\left(2\pi - 3\sqrt{3}\right) = \boxed{\pi - \frac{3\sqrt{3}}{2}} \approx 0.5435.$$

