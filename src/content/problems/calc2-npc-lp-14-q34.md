---
id: "calc2-npc-lp-14-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 34
question_label: "E2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R}(x+z)\,dv$$ dengan transformasi $x=3u$, $y=2v$, $z=2w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 1$, $0\le v\le 1$, $0\le w\le 2$

## Hint

The Jacobian is $3\cdot 2\cdot 2=12$ and $x+z=3u+2w$.

## Solution

The transformation is linear with

$$|J| = \begin{vmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{vmatrix} = 12,$$

and $x+z=3u+2w$. Then

$$\int_{0}^{1}\int_{0}^{1}\int_{0}^{2}(3u+2w)\cdot 12\,dw\,dv\,du = 12\int_{0}^{1}\int_{0}^{2}(3u+2w)\,dw\,du.$$

$$\int_{0}^{2}(3u+2w)\,dw = 6u+4, \qquad \int_{0}^{1}(6u+4)\,du = 3+4 = 7,$$

so the value is $12\cdot 7 = \boxed{84}$.
