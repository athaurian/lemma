---
id: "calc2-npc-lp-14-q39"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 39
question_label: "E7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q39.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R}\sqrt{x^{2}+y^{2}}\,dv$$ dengan transformasi $x=u\cos v$, $y=u\sin v$, $z=w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 3$, $0\le v\le\pi$, $0\le w\le 2$

## Hint

For $x=u\cos v$, $y=u\sin v$ the $uv$-Jacobian is $u$, so the full Jacobian is $u$. Also $\sqrt{x^{2}+y^{2}}=u$.

## Solution

The transformation is cylindrical in disguise:

$$|J| = \Big|\det\begin{pmatrix} \cos v & -u\sin v & 0 \\ \sin v & u\cos v & 0 \\ 0 & 0 & 1 \end{pmatrix}\Big| = u,$$

and $\sqrt{x^{2}+y^{2}}=u$. Then

$$\int_{0}^{3}\int_{0}^{\pi}\int_{0}^{2} u\cdot u\,dw\,dv\,du = \Big(\int_{0}^{3}u^{2}\,du\Big)\cdot\pi\cdot 2 = 9\cdot 2\pi = \boxed{18\pi}$$
