---
id: "calc2-npc-lp-09-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q09.py"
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

$$r = 2 - 4\sin\left(\theta - \frac{\pi}{6}\right), \qquad \text{loop kecil}$$

## Hint

Substitute $u = \theta - \pi/6$ to turn the equation into $r = 2 - 4\sin u$. The small loop is the inner loop, where $r < 0$.

## Solution

**(a) Sketch.** A limaçon with an inner loop, rotated by $\pi/6$ from the standard orientation: it is symmetric about the line $\theta = 2\pi/3$. With $u = \theta - \pi/6$, the outer loop is centered on $u = 3\pi/2$ and the inner loop on $u = \pi/2$.

**(b) Area.** The zeros are where $\sin u = \frac{1}{2}$, that is $u = \pi/6$ and $u = 5\pi/6$, that is $\theta = \pi/3$ and $\theta = \pi$. Between them $r \le 0$, so

$$A = \frac{1}{2}\int_{\pi/3}^{\pi} \left(2 - 4\sin\left(\theta - \frac{\pi}{6}\right)\right)^2 d\theta = \frac{1}{2}\int_{\pi/6}^{5\pi/6} (2 - 4\sin u)^2 \, du.$$

Expand:

$$(2 - 4\sin u)^2 = 4 - 16\sin u + 16\sin^2 u = 12 - 16\sin u - 8\cos 2u.$$

Then

$$A = \frac{1}{2}\Big[ 12u + 16\cos u - 4\sin 2u \Big]_{\pi/6}^{5\pi/6}.$$

At $u = 5\pi/6$: $10\pi - 8\sqrt{3} + 2\sqrt{3} = 10\pi - 6\sqrt{3}$.

At $u = \pi/6$: $2\pi + 8\sqrt{3} - 2\sqrt{3} = 2\pi + 6\sqrt{3}$.

Subtracting and halving,

$$A = \frac{1}{2}\left(8\pi - 12\sqrt{3}\right) = \boxed{4\pi - 6\sqrt{3}} \approx 2.174.$$

