---
id: "calc2-npc-lp-14-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 35
question_label: "E3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R} z^{2}\,dv$$ dengan transformasi $x=u$, $y=4v$, $z=3w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 2$, $-1\le v\le 1$, $0\le w\le 1$

## Hint

The Jacobian is $1\cdot 4\cdot 3=12$ and $z^{2}=9w^{2}$.

## Solution

The transformation is linear with

$$|J| = \begin{vmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 3 \end{vmatrix} = 12,$$

and $z^{2}=9w^{2}$. Then

$$\int_{0}^{2}\int_{-1}^{1}\int_{0}^{1} 9w^{2}\cdot 12\,dw\,dv\,du = 108\cdot 2\cdot 2\cdot\frac{1}{3} = \boxed{144}$$
