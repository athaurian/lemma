---
id: "calc2-npc-lp-14-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 22
question_label: "C6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\iiint_{D}\sqrt{x^{2}+y^{2}+z^{2}}\,dV$$ dimana $D$ adalah benda padat yang dibatasi dibawah oleh kerucut $z=\sqrt{x^{2}+y^{2}}$ dan di atas oleh bola $x^{2}+y^{2}+z^{2}=9$

## Hint

The cone and the sphere fix $0\le\varphi\le\pi/4$ and $0\le\rho\le 3$, and $\sqrt{x^{2}+y^{2}+z^{2}}=\rho$.

## Solution

The cone is $\varphi=\pi/4$ and the sphere is $\rho=3$, so

$$0\le\theta\le 2\pi,\qquad 0\le\varphi\le\frac{\pi}{4},\qquad 0\le\rho\le 3.$$

Since $\sqrt{x^{2}+y^{2}+z^{2}}=\rho$ and $dV=\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta$:

$$\int_{0}^{2\pi}\int_{0}^{\pi/4}\int_{0}^{3}\rho^{3}\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot\Big(1-\frac{\sqrt{2}}{2}\Big)\cdot\frac{81}{4} = \boxed{\frac{81\pi(2-\sqrt{2})}{4}}$$
