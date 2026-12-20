---
id: "calc2-npc-lp-14-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 32
question_label: "D8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R}(x-y)e^{x+y}\,dA$$ dengan transformasi $u=x+y$, $v=x-y$ dan daerah pada bidang $uv$ diberikan oleh $0\le u\le 1$ dan $0\le v\le 1$

## Hint

$x=(u+v)/2$ and $y=(u-v)/2$ give $|J|=1/2$, and the integrand becomes $v e^{u}$.

## Solution

With $u=x+y$, $v=x-y$, the integrand is $v e^{u}$ and $|J|=1/2$:

$$\int_{0}^{1}\int_{0}^{1} v e^{u}\cdot\frac{1}{2}\,dv\,du = \frac{1}{2}\Big(\int_{0}^{1}v\,dv\Big)\Big(\int_{0}^{1}e^{u}\,du\Big) = \frac{1}{2}\cdot\frac{1}{2}\cdot(e-1) = \boxed{\frac{e-1}{4}}$$
