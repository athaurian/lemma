---
id: "calc2-npc-lp-14-q38"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 38
question_label: "E6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q38.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R} z\,dv$$ dengan transformasi $x=2u$, $y=3v$, $z=2w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 1$, $0\le v\le u$, $0\le w\le 2$

## Hint

The Jacobian is $2\cdot 3\cdot 2=12$, and the $v$-range $0\le v\le u$ couples two variables.

## Solution

The transformation is linear with

$$|J| = \begin{vmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 2 \end{vmatrix} = 12,$$

and $z=2w$. Then

$$\int_{0}^{1}\int_{0}^{u}\int_{0}^{2} 2w\cdot 12\,dw\,dv\,du = 24\cdot\Big(\int_{0}^{1}u\,du\Big)\cdot\Big(\int_{0}^{2}w\,dw\Big) = 24\cdot\frac{1}{2}\cdot 2 = \boxed{24}$$
