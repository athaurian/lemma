---
id: "calc2-npc-lp-14-q40"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 40
question_label: "E8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q40.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R}(x-y)^{2}\,dv$$ dengan transformasi $x=3u+v$, $y=3u-v$, $z=4w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 1$, $0\le v\le 2$, $0\le w\le 1$

## Hint

The Jacobian is $|(3)(-1)-(1)(3)|\cdot 4 = 24$, and $x-y=2v$.

## Solution

The transformation is linear with

$$|J| = \Big|\det\begin{pmatrix} 3 & 1 & 0 \\ 3 & -1 & 0 \\ 0 & 0 & 4 \end{pmatrix}\Big| = |-6|\cdot 4 = 24,$$

and $x-y=2v$, so $(x-y)^{2}=4v^{2}$. Then

$$\int_{0}^{1}\int_{0}^{2}\int_{0}^{1} 4v^{2}\cdot 24\,dw\,dv\,du = 96\cdot 1\cdot\frac{8}{3}\cdot 1 = \boxed{256}$$
