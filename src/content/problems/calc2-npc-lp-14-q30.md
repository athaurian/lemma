---
id: "calc2-npc-lp-14-q30"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 30
question_label: "D6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q30.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R}\frac{x-y}{x+y}\,dA$$ dengan transformasi $u=x+y$, $v=x-y$ dan daerah pada bidang $uv$ diberikan oleh $1\le u\le 3$ dan $-1\le v\le 1$

## Hint

$x=(u+v)/2$ and $y=(u-v)/2$, so $|J|=1/2$ and $(x-y)/(x+y)=v/u$.

## Solution

With $u=x+y$, $v=x-y$:

$$x=\frac{u+v}{2},\qquad y=\frac{u-v}{2},\qquad |J| = \frac{1}{2},\qquad \frac{x-y}{x+y} = \frac{v}{u}.$$

$$\int_{1}^{3}\int_{-1}^{1}\frac{v}{u}\cdot\frac{1}{2}\,dv\,du = \frac{1}{2}\Big(\int_{1}^{3}\frac{du}{u}\Big)\Big(\int_{-1}^{1}v\,dv\Big) = \frac{1}{2}\cdot\ln 3\cdot 0 = \boxed{0}$$
