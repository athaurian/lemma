---
id: "calc2-npc-lp-14-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 19
question_label: "C3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\int_{-3}^{3}\int_{-\sqrt{9-x^{2}}}^{\sqrt{9-x^{2}}}\int_{0}^{\sqrt{9-x^{2}-y^{2}}}(x^{2}+y^{2}+z^{2})\,dz\,dy\,dx$$

## Hint

The three bounds describe the upper half of the ball of radius $3$, and the integrand is $\rho^{2}$.

## Solution

The bounds $0\le z\le\sqrt{9-x^{2}-y^{2}}$, $-\sqrt{9-x^{2}}\le y\le\sqrt{9-x^{2}}$, $-3\le x\le 3$ describe the upper hemisphere of radius $3$. In spherical coordinates

$$0\le\theta\le 2\pi,\qquad 0\le\varphi\le\frac{\pi}{2},\qquad 0\le\rho\le 3,$$

and $x^{2}+y^{2}+z^{2}=\rho^{2}$, $dV=\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta$:

$$\int_{0}^{2\pi}\int_{0}^{\pi/2}\int_{0}^{3}\rho^{4}\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot 1\cdot\frac{3^{5}}{5} = \boxed{\frac{486\pi}{5}}$$
