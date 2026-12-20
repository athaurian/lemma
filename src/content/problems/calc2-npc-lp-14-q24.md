---
id: "calc2-npc-lp-14-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 24
question_label: "C8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed statement writes Ex where E is meant; transcribed verbatim."
---

## Problem

Bagian C. Hitung nilai integral lipat tiga berikut dengan menggunakan sistem koordinat bola.

$$\iiint_{E}\frac{1}{x^{2}+y^{2}+z^{2}}\,dV$$ dimana $Ex$ adalah daerah yang terletak diantara dua bola konsentris $x^{2}+y^{2}+z^{2}=1$ dan $x^{2}+y^{2}+z^{2}=4$

## Hint

With $dV=\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta$ and integrand $1/\rho^{2}$, only the radial integral remains nontrivial.

## Solution

Between the spheres $1\le\rho\le 2$, and

$$\frac{1}{x^{2}+y^{2}+z^{2}}\,dV = \frac{1}{\rho^{2}}\cdot\rho^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta = \sin\varphi\,d\rho\,d\varphi\,d\theta.$$

$$\int_{0}^{2\pi}\int_{0}^{\pi}\int_{1}^{2}\sin\varphi\,d\rho\,d\varphi\,d\theta = 2\pi\cdot 2\cdot 1 = \boxed{4\pi}$$
