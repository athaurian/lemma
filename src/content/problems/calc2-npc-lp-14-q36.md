---
id: "calc2-npc-lp-14-q36"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 36
question_label: "E4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q36.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R} xyz\,dv$$ dengan transformasi $x=u$, $y=2v$, $z=4w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 1$, $0\le v\le 1$, $0\le w\le 1$

## Hint

The Jacobian is $1\cdot 2\cdot 4=8$ and $xyz=8uvw$.

## Solution

The transformation is linear with

$$|J| = \begin{vmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 4 \end{vmatrix} = 8,$$

and $xyz = u\cdot 2v\cdot 4w = 8uvw$. Then

$$\int_{0}^{1}\int_{0}^{1}\int_{0}^{1} 8uvw\cdot 8\,dw\,dv\,du = 64\cdot\frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2} = \boxed{8}$$
