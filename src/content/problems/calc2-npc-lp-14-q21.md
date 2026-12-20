---
id: "calc2-npc-lp-14-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 21
question_label: "C5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\int_{-1}^{1}\int_{-\sqrt{1-x^{2}}}^{\sqrt{1-x^{2}}}\int_{-\sqrt{1-x^{2}-y^{2}}}^{\sqrt{1-x^{2}-y^{2}}} e^{(x^{2}+y^{2}+z^{2})^{3/2}}\,dz\,dy\,dx$$

## Hint

The bounds are the whole unit ball, so $0\le\rho\le 1$, $0\le\varphi\le\pi$, $0\le\theta\le 2\pi$.

## Solution

The bounds describe the entire unit ball. In spherical coordinates,

$$0\le\rho\le 1,\qquad 0\le\varphi\le\pi,\qquad 0\le\theta\le 2\pi,$$

and $e^{(x^{2}+y^{2}+z^{2})^{3/2}}=e^{\rho^{3}}$:

$$\int_{0}^{2\pi}\int_{0}^{\pi}\int_{0}^{1} e^{\rho^{3}}\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot 2\cdot\Big[\frac{e^{\rho^{3}}}{3}\Big]_{0}^{1} = \boxed{\frac{4\pi(e-1)}{3}}$$
