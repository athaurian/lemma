---
id: "calc2-npc-lp-14-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 28
question_label: "D4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R} xy\,dA$$ dengan transformasi $x=2u+v$, $y=u-v$ dan daerah pada bidang $uv$ diberikan oleh $0\le u\le 2$ dan $-1\le v\le 1$

## Hint

The Jacobian is the constant $|\det\begin{pmatrix}2&1\\1&-1\end{pmatrix}| = 3$.

## Solution

From $x=2u+v$, $y=u-v$:

$$|J| = \Big|\det\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}\Big| = |{-2}-1| = 3.$$

Also $xy=(2u+v)(u-v)=2u^{2}-uv-v^{2}$, so

$$\int_{0}^{2}\int_{-1}^{1}(2u^{2}-uv-v^{2})\cdot 3\,dv\,du = 3\int_{0}^{2}\Big(4u^{2}-\frac{2}{3}\Big)\,du = 3\Big(\frac{32}{3}-\frac{4}{3}\Big) = \boxed{28}$$
