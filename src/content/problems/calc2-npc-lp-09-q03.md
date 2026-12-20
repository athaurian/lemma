---
id: "calc2-npc-lp-09-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q03.py"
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

$$r = 2 + 4\sin\theta, \qquad \text{loop besar}$$

## Hint

The outer loop is traced while $r \ge 0$, which is the interval between the two zeros of $r$ that contains $\theta = \pi/2$. Use the symmetry about $\theta = \pi/2$.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the $y$-axis. Since $2 + 4\sin\theta = 0$ at $\theta = 7\pi/6$ and $\theta = 11\pi/6$, the inner loop is at the bottom, reaching $(0,2)$ at $\theta = 3\pi/2$ (there $r = -2$). The outer loop reaches $(0,6)$ at $\theta = \pi/2$ and passes through $(\pm2,0)$.

**(b) Area.** The outer loop is traced on $-\pi/6 \le \theta \le 7\pi/6$, an interval symmetric about $\pi/2$, so

$$A = \frac{1}{2}\int_{-\pi/6}^{7\pi/6} (2 + 4\sin\theta)^2 \, d\theta = \int_{-\pi/6}^{\pi/2} (2 + 4\sin\theta)^2 \, d\theta.$$

Expand:

$$(2 + 4\sin\theta)^2 = 4 + 16\sin\theta + 16\sin^2\theta = 12 + 16\sin\theta - 8\cos 2\theta.$$

Then

$$A = \Big[ 12\theta - 16\cos\theta - 4\sin 2\theta \Big]_{-\pi/6}^{\pi/2}.$$

At $\theta = \pi/2$: $6\pi$. At $\theta = -\pi/6$: $-2\pi - 16\cdot\frac{\sqrt{3}}{2} - 4\cdot\left(-\frac{\sqrt{3}}{2}\right) = -2\pi - 6\sqrt{3}$.

Subtracting,

$$A = \boxed{8\pi + 6\sqrt{3}} \approx 35.525.$$

