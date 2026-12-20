---
id: "calc2-npc-lp-14-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 20
question_label: "C4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\int_{0}^{\sqrt{2}}\int_{0}^{\sqrt{2-x^{2}}}\int_{\sqrt{x^{2}+y^{2}}}^{\sqrt{4-x^{2}-y^{2}}} z^{2}\,dz\,dy\,dx$$

## Hint

The inner bounds are the cone $z=\sqrt{x^{2}+y^{2}}$ and the sphere of radius $2$. The outer bounds give the quarter disk of radius $\sqrt{2}$, exactly where the cone meets the sphere.

## Solution

The inner bounds place the solid above the cone $z=\sqrt{x^{2}+y^{2}}$ and below the sphere $x^{2}+y^{2}+z^{2}=4$, and the outer bounds keep $x,y\ge 0$. The cone meets the sphere where $2r^{2}=4$, that is $r=\sqrt{2}$, which is exactly the boundary $x^{2}+y^{2}=2$ of the outer region. Hence the solid is

$$0\le\theta\le\frac{\pi}{2},\qquad 0\le\varphi\le\frac{\pi}{4},\qquad 0\le\rho\le 2,$$

with integrand $z^{2}=\rho^{2}\cos^{2}\varphi$:

$$\int_{0}^{\pi/2}\int_{0}^{\pi/4}\int_{0}^{2}\rho^{4}\cos^{2}\varphi\sin\varphi\,d\rho\,d\varphi\,d\theta = \frac{\pi}{2}\cdot\frac{32}{5}\cdot\frac{1-\frac{\sqrt{2}}{4}}{3} = \boxed{\frac{4\pi(4-\sqrt{2})}{15}}$$
