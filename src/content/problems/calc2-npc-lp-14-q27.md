---
id: "calc2-npc-lp-14-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 27
question_label: "D3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R}(x+y)^{2}(x-y)\,dA$$ dengan transformasi $u=x+y$, $v=x-y$ dan daerah pada bidang $uv$ diberikan oleh $1\le u\le 3$ dan $0\le v\le 2$

## Hint

With $u=x+y$ and $v=x-y$, the integrand is $u^{2}v$ and $|J|=1/2$.

## Solution

With $u=x+y$, $v=x-y$:

$$x=\frac{u+v}{2},\qquad y=\frac{u-v}{2},\qquad |J| = \frac{1}{2}.$$

$$\int_{1}^{3}\int_{0}^{2} u^{2}v\cdot\frac{1}{2}\,dv\,du = \frac{1}{2}\Big(\int_{1}^{3}u^{2}\,du\Big)\Big(\int_{0}^{2}v\,dv\Big) = \frac{1}{2}\cdot\frac{26}{3}\cdot 2 = \boxed{\frac{26}{3}}$$
