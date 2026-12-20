---
id: "calc2-npc-lp-09-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q06.py"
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

$$r = 6 - 7\cos\theta, \qquad \text{loop kecil}$$

## Hint

The small loop is the inner loop, traced while $r < 0$, which happens around $\theta = 0$. Find the zeros of $r$ and integrate $\frac{1}{2}r^2$ between them.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the polar axis. The zeros satisfy $\cos\theta = 6/7$, so with $\beta = \arccos(6/7) \approx 0.5411$ we have $r < 0$ exactly for $-\beta < \theta < \beta$. The inner loop is around $\theta = 0$ and reaches $(-1,0)$ there. The outer loop reaches $(-13,0)$ at $\theta = \pi$ and passes through $(0,\pm6)$.

**(b) Area.** Between the zeros $r \le 0$, so by symmetry

$$A = \frac{1}{2}\int_{-\beta}^{\beta} (6 - 7\cos\theta)^2 \, d\theta = \int_{0}^{\beta} (6 - 7\cos\theta)^2 \, d\theta.$$

Expand:

$$(6 - 7\cos\theta)^2 = 36 - 84\cos\theta + 49\cos^2\theta = \frac{121}{2} - 84\cos\theta + \frac{49}{2}\cos 2\theta.$$

Then

$$A = \left[ \frac{121\theta}{2} - 84\sin\theta + \frac{49\sin 2\theta}{4} \right]_{0}^{\beta}.$$

Using $\cos\beta = \frac{6}{7}$, $\sin\beta = \frac{\sqrt{13}}{7}$ and $\sin 2\beta = \frac{12\sqrt{13}}{49}$:

$$A = \frac{121\beta}{2} - 12\sqrt{13} + 3\sqrt{13} = \boxed{\frac{121}{2}\arccos\frac{6}{7} - 9\sqrt{13}} \approx 0.2866.$$

