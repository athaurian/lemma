---
id: "calc2-npc-lp-14-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 31
question_label: "D7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R}(3x+2y)^{2}(x-y)\,dA$$ dengan transformasi $u=3x+2y$, $v=x-y$ dan daerah pada bidang $uv$ diberikan oleh $0\le u\le 2$ dan $0\le v\le 1$

## Hint

Solve $u=3x+2y$, $v=x-y$ for $x$ and $y$: $x=(u+2v)/5$, $y=(u-3v)/5$, and $|J|=1/5$.

## Solution

From $u=3x+2y$ and $v=x-y$:

$$x=\frac{u+2v}{5},\qquad y=\frac{u-3v}{5},\qquad |J| = \Big|\det\begin{pmatrix} 1/5 & 2/5 \\ 1/5 & -3/5 \end{pmatrix}\Big| = \frac{1}{5}.$$

The integrand is $u^{2}v$, so

$$\int_{0}^{2}\int_{0}^{1}u^{2}v\cdot\frac{1}{5}\,dv\,du = \frac{1}{5}\Big(\int_{0}^{2}u^{2}\,du\Big)\Big(\int_{0}^{1}v\,dv\Big) = \frac{1}{5}\cdot\frac{8}{3}\cdot\frac{1}{2} = \boxed{\frac{4}{15}}$$
