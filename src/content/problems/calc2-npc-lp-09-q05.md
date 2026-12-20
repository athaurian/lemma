---
id: "calc2-npc-lp-09-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 9: Kalkulus dalam Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-09"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-09-q05.py"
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

$$r = 3 + 6\sin\theta, \qquad \text{loop kecil}$$

## Hint

The small loop is the inner loop, traced while $r < 0$. It is the curve of the previous limaçon pattern scaled by $3$.

## Solution

**(a) Sketch.** A limaçon with an inner loop, symmetric about the $y$-axis. The zeros are $\theta = 7\pi/6$ and $\theta = 11\pi/6$. The outer loop reaches $(0,9)$ at $\theta = \pi/2$ and passes through $(\pm3,0)$. The inner loop is traced between the zeros and reaches $(0,3)$ at $\theta = 3\pi/2$, where $r = -3$.

**(b) Area.** Between the zeros $r \le 0$, so

$$A = \frac{1}{2}\int_{7\pi/6}^{11\pi/6} (3 + 6\sin\theta)^2 \, d\theta = \frac{9}{2}\int_{7\pi/6}^{11\pi/6} (1 + 2\sin\theta)^2 \, d\theta.$$

The integral is the one computed for the limaçon $r = 1 + 2\sin\theta$ (see the same pattern), whose inner-loop area is $\pi - \frac{3\sqrt{3}}{2}$. Therefore

$$A = 9\left(\pi - \frac{3\sqrt{3}}{2}\right) = \boxed{9\pi - \frac{27\sqrt{3}}{2}} \approx 4.892.$$

