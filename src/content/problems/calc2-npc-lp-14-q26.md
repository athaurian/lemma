---
id: "calc2-npc-lp-14-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 26
question_label: "D2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R} \cos(x-y)\sin(x+y)\,dA$$ dengan transformasi $u=x-y$, $v=x+y$ dan daerah pada bidang $uv$ diberikan oleh $0\le u\le\pi/2$ dan $0\le v\le\pi$

## Hint

Solve for $x$ and $y$: $x=(v+u)/2$, $y=(v-u)/2$, and $|J|=1/2$.

## Solution

With $u=x-y$ and $v=x+y$,

$$x=\frac{v+u}{2},\qquad y=\frac{v-u}{2},\qquad \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 1/2 & 1/2 \\ -1/2 & 1/2 \end{vmatrix} = \frac{1}{2}.$$

Then $\cos(x-y)\sin(x+y)=\cos u\sin v$ and

$$\int_{0}^{\pi/2}\int_{0}^{\pi}\cos u\sin v\cdot\frac{1}{2}\,dv\,du = \frac{1}{2}\Big(\int_{0}^{\pi/2}\cos u\,du\Big)\Big(\int_{0}^{\pi}\sin v\,dv\Big) = \frac{1}{2}\cdot 1\cdot 2 = \boxed{1}$$
