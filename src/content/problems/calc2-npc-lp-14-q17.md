---
id: "calc2-npc-lp-14-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 17
question_label: "C1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\iiint e^{(x^{2}+y^{2}+z^{2})^{3/2}}\,dV$$ di mana $E$ adalah daerah benda pejal yang berada di oktan pertama yang dibatasi oleh bola $x^{2}+y^{2}+z^{2}=1$

## Hint

In spherical coordinates $x^{2}+y^{2}+z^{2}=\rho^{2}$, so the integrand simplifies to $e^{\rho^{3}}$.

## Solution

In spherical coordinates $x^{2}+y^{2}+z^{2}=\rho^{2}$ and $dV=\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta$. The first octant gives $0\le\theta\le\pi/2$, $0\le\varphi\le\pi/2$, and the unit sphere gives $0\le\rho\le 1$. The integrand is

$$e^{(x^{2}+y^{2}+z^{2})^{3/2}} = e^{(\rho^{2})^{3/2}} = e^{\rho^{3}}.$$

$$\int_{0}^{\pi/2}\int_{0}^{\pi/2}\int_{0}^{1} e^{\rho^{3}}\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta = \frac{\pi}{2}\cdot 1\cdot\Big[\frac{e^{\rho^{3}}}{3}\Big]_{0}^{1} = \boxed{\frac{\pi(e-1)}{6}}$$
