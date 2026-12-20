---
id: "calc2-npc-lp-14-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 23
question_label: "C7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\iiint_{G} y\,dV$$ dimana $G$ adalah daerah di oktan pertama yang berada di dalam bola $x^{2}+y^{2}+z^{2}=16$

## Hint

In the first octant $0\le\theta\le\pi/2$ and $0\le\varphi\le\pi/2$, and $y=\rho\sin\varphi\sin\theta$.

## Solution

The first octant inside the sphere of radius $4$ is

$$0\le\theta\le\frac{\pi}{2},\qquad 0\le\varphi\le\frac{\pi}{2},\qquad 0\le\rho\le 4,$$

and $y=\rho\sin\varphi\sin\theta$:

$$\int_{0}^{\pi/2}\int_{0}^{\pi/2}\int_{0}^{4}\rho^{3}\sin^{2}\varphi\sin\theta\,d\rho\,d\varphi\,d\theta = 64\cdot\frac{\pi}{4}\cdot 1 = \boxed{16\pi}$$

since $\int_{0}^{\pi/2}\sin^{2}\varphi\,d\varphi=\pi/4$ and $\int_{0}^{\pi/2}\sin\theta\,d\theta=1$.
