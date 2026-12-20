---
id: "calc2-npc-lp-14-q37"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 37
question_label: "E5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R}(x+y)\,dv$$ dengan transformasi $x=u+v$, $y=u-v$, $z=2w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 2$, $0\le v\le 1$, $0\le w\le 3$

## Hint

The $uv$-part has $|J|=2$ and the $z=2w$ part adds a factor $2$, so $|J|=4$. Also $x+y=2u$.

## Solution

The transformation is linear with

$$|J| = \Big|\det\begin{pmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 2 \end{pmatrix}\Big| = |-2|\cdot 2 = 4,$$

and $x+y=2u$. Then

$$\int_{0}^{2}\int_{0}^{1}\int_{0}^{3} 2u\cdot 4\,dw\,dv\,du = 8\cdot\Big(\int_{0}^{2}u\,du\Big)\cdot 1\cdot 3 = 8\cdot 2\cdot 3 = \boxed{48}$$
