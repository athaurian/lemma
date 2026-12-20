---
id: "calc2-npc-lp-09-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q04.py"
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

$$r = 5 - 10\sin\theta, \qquad \text{loop besar}$$

## Hint

The outer loop is traced while $r \ge 0$, the interval between the zeros of $r$ that contains $\theta = 3\pi/2$. Use the symmetry about $\theta = 3\pi/2$.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the $y$-axis. The zeros are at $\theta = \pi/6$ and $\theta = 5\pi/6$, and $r < 0$ between them, so the inner loop is around $\theta = \pi/2$, reaching $(0,-5)$ there. The outer loop reaches $(0,-15)$ at $\theta = 3\pi/2$ and passes through $(\pm 5, 0)$.

**(b) Area.** The outer loop is traced for $5\pi/6 \le \theta \le 13\pi/6$, symmetric about $3\pi/2$, so

$$A = \frac{1}{2}\int_{5\pi/6}^{13\pi/6} (5 - 10\sin\theta)^2 \, d\theta = \int_{3\pi/2}^{13\pi/6} (5 - 10\sin\theta)^2 \, d\theta.$$

Expand:

$$(5 - 10\sin\theta)^2 = 25 - 100\sin\theta + 100\sin^2\theta = 75 - 100\sin\theta - 50\cos 2\theta.$$

Then

$$A = \Big[ 75\theta + 100\cos\theta - 25\sin 2\theta \Big]_{3\pi/2}^{13\pi/6}.$$

At $\theta = 13\pi/6$: $\frac{325\pi}{2} + 50\sqrt{3} - \frac{25\sqrt{3}}{2} = \frac{325\pi}{2} + \frac{75\sqrt{3}}{2}$.

At $\theta = 3\pi/2$: $\frac{225\pi}{2}$.

Subtracting,

$$A = \boxed{50\pi + \frac{75\sqrt{3}}{2}} \approx 222.032.$$

