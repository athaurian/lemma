---
id: "calc2-npc-lp-09-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q10.py"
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

$$r = 3 + 5\sin\left(\theta + \frac{\pi}{4}\right), \qquad \text{loop besar}$$

## Hint

Substitute $u = \theta + \pi/4$. The outer loop is traced while $r \ge 0$, between the zeros of $r$, and it is symmetric about $u = \pi/2$.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the line $\theta = \pi/4$ (where $u = \pi/2$). With $u = \theta + \pi/4$ the zeros satisfy $\sin u = -3/5$, so with $\delta = \arcsin(3/5) \approx 0.6435$ the outer loop is traced for $-\delta \le u \le \pi + \delta$. It reaches distance $8$ on the ray $\theta = \pi/4$, and the inner loop reaches distance $2$ on the same ray ($r = -2$ at $\theta = 5\pi/4$).

**(b) Area.** By symmetry about $u = \pi/2$,

$$A = \frac{1}{2}\int_{-\delta}^{\pi+\delta} (3 + 5\sin u)^2 \, du = \int_{-\delta}^{\pi/2} (3 + 5\sin u)^2 \, du.$$

Expand:

$$(3 + 5\sin u)^2 = 9 + 30\sin u + 25\sin^2 u = \frac{43}{2} + 30\sin u - \frac{25}{2}\cos 2u.$$

Then

$$A = \left[ \frac{43u}{2} - 30\cos u - \frac{25\sin 2u}{4} \right]_{-\delta}^{\pi/2}.$$

At $u = \pi/2$ the bracket is $\frac{43\pi}{4}$.

At $u = -\delta$: $\cos(-\delta) = \frac{4}{5}$ and $\sin(-2\delta) = -\frac{24}{25}$, so the bracket equals

$$-\frac{43\delta}{2} - 24 + 6 = -\frac{43\delta}{2} - 18.$$

Subtracting,

$$A = \boxed{\frac{43\pi}{4} + \frac{43}{2}\arcsin\frac{3}{5} + 18} \approx 65.607.$$

