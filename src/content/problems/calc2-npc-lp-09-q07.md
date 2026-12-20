---
id: "calc2-npc-lp-09-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q07.py"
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

$$r = 1 + 10\sin\theta, \qquad \text{loop kecil}$$

## Hint

The small loop is the inner loop, traced while $r < 0$, around $\theta = 3\pi/2$. Find where $r = 0$ and use the symmetry about the vertical axis.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the $y$-axis. The zeros satisfy $\sin\theta = -1/10$, so with $\gamma = \arcsin(1/10) \approx 0.1002$ the inner loop is traced for $\pi + \gamma \le \theta \le 2\pi - \gamma$ and reaches $(0,9)$ at $\theta = 3\pi/2$, where $r = -9$. The outer loop reaches $(0,11)$ at $\theta = \pi/2$ and passes through $(\pm1,0)$.

**(b) Area.** On the inner-loop interval $r \le 0$, and the interval is symmetric about $3\pi/2$:

$$A = \frac{1}{2}\int_{\pi+\gamma}^{2\pi-\gamma} (1 + 10\sin\theta)^2 \, d\theta = \int_{3\pi/2}^{2\pi-\gamma} (1 + 10\sin\theta)^2 \, d\theta.$$

Expand:

$$(1 + 10\sin\theta)^2 = 1 + 20\sin\theta + 100\sin^2\theta = 51 + 20\sin\theta - 50\cos 2\theta.$$

Then

$$A = \Big[ 51\theta - 20\cos\theta - 25\sin 2\theta \Big]_{3\pi/2}^{2\pi-\gamma}.$$

At $\theta = 2\pi - \gamma$, using $\sin\gamma = \frac{1}{10}$, $\cos\gamma = \frac{3\sqrt{11}}{10}$ and $\sin 2\gamma = \frac{3\sqrt{11}}{50}$:

$$51(2\pi - \gamma) - 6\sqrt{11} + \frac{3\sqrt{11}}{2} = 102\pi - 51\gamma - \frac{9\sqrt{11}}{2}.$$

At $\theta = 3\pi/2$: $\frac{153\pi}{2}$.

Subtracting,

$$A = \boxed{\frac{51\pi}{2} - 51\arcsin\frac{1}{10} - \frac{9\sqrt{11}}{2}} \approx 60.077.$$

