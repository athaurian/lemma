---
id: "calc2-npc-lp-14-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 33
question_label: "E1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The Bagian E instruction says integral lipat dua, but every problem in the section is a triple integral; transcribed verbatim."
---

## Problem

Bagian E. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iiint_{R} y\,dv$$ dengan transformasi $x=2u$, $y=v$, $z=4w$ dan daerah pada bidang $uvw$ diberikan oleh $0\le u\le 1$, $0\le v\le 2$, $0\le w\le 1$

## Hint

The Jacobian is the constant product $2\cdot 1\cdot 4=8$.

## Solution

The transformation is linear with

$$|J| = \Big|\frac{\partial(x,y,z)}{\partial(u,v,w)}\Big| = \begin{vmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{vmatrix} = 8.$$

With $y=v$:

$$\int_{0}^{1}\int_{0}^{2}\int_{0}^{1} v\cdot 8\,dw\,dv\,du = 8\cdot 1\cdot\Big[\frac{v^{2}}{2}\Big]_{0}^{2}\cdot 1 = \boxed{16}$$
