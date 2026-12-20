---
id: "calc2-npc-lp-09-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q08.py"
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

$$r = 2 - 4\sin\theta, \qquad \text{loop besar}$$

## Hint

The outer loop is traced while $r \ge 0$, the interval between the zeros of $r$ that contains $\theta = 3\pi/2$. Use the symmetry about $\theta = 3\pi/2$ and compare with the rotated limaçon $r = 2 + 4\sin\theta$.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the $y$-axis. The zeros are $\theta = \pi/6$ and $\theta = 5\pi/6$, with $r < 0$ between them, so the inner loop is around $\theta = \pi/2$ and reaches $(0,-2)$ there. The outer loop reaches $(0,-6)$ at $\theta = 3\pi/2$ and passes through $(\pm2,0)$.

**(b) Area.** The outer loop is traced for $5\pi/6 \le \theta \le 13\pi/6$, symmetric about $3\pi/2$:

$$A = \frac{1}{2}\int_{5\pi/6}^{13\pi/6} (2 - 4\sin\theta)^2 \, d\theta = \int_{3\pi/2}^{13\pi/6} (2 - 4\sin\theta)^2 \, d\theta.$$

Expand:

$$(2 - 4\sin\theta)^2 = 4 - 16\sin\theta + 16\sin^2\theta = 12 - 16\sin\theta - 8\cos 2\theta.$$

Then

$$A = \Big[ 12\theta + 16\cos\theta - 4\sin 2\theta \Big]_{3\pi/2}^{13\pi/6}.$$

At $\theta = 13\pi/6$: $26\pi + 8\sqrt{3} - 2\sqrt{3} = 26\pi + 6\sqrt{3}$.

At $\theta = 3\pi/2$: $18\pi$.

Subtracting,

$$A = \boxed{8\pi + 6\sqrt{3}} \approx 35.525.$$

This is the value for $r = 2 + 4\sin\theta$ as well, which is expected because the two curves are mirror images.

