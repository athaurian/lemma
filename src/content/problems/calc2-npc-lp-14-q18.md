---
id: "calc2-npc-lp-14-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 18
question_label: "C2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\iiint z\,dV$$ dengan $E$ berada di dalam bola $x^{2}+y^{2}+z^{2}\le 16$ dan di atas kerucut $z=\sqrt{x^{2}+y^{2}}$

## Hint

Above the cone means $0\le\varphi\le\pi/4$, and $z=\rho\cos\varphi$ on the sphere of radius $4$.

## Solution

The sphere is $\rho=4$ and the cone $z=\sqrt{x^{2}+y^{2}}$ is $\varphi=\pi/4$. Inside the sphere and above the cone:

$$0\le\theta\le 2\pi,\qquad 0\le\varphi\le\frac{\pi}{4},\qquad 0\le\rho\le 4.$$

With $z=\rho\cos\varphi$ and $dV=\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta$:

$$\int_{0}^{2\pi}\int_{0}^{\pi/4}\int_{0}^{4} \rho^{3}\cos\varphi\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot\frac{4^{4}}{4}\cdot\Big[\frac{\sin^{2}\varphi}{2}\Big]_{0}^{\pi/4} = 2\pi\cdot 64\cdot\frac{1}{4} = \boxed{32\pi}$$
