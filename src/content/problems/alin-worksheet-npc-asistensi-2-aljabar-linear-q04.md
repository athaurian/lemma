---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 4
question_label: "(b)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-aljabar-linear-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Solution slide p. 9 gives the same parametric family with x4 = t."
  - "The printed matrix is in row echelon form rather than fully reduced, so the solution back-substitutes directly."
---

## Problem

Berikut adalah matriks augmented untuk suatu sistem persamaan linear telah direduksi dengan operasi baris hingga mencapai bentuk eselon baris tereduksi (EBT). Selesaikan sistem-sistem berikut.

(b)

$$\left[\begin{array}{cccc|c} 1 & 0 & 8 & -5 & 6 \\ 0 & 1 & 4 & -9 & 3 \\ 0 & 0 & 1 & 1 & 2 \end{array}\right]$$

## Hint

Four unknowns, three equations. The bottom row relates $x_3$ and $x_4$, so one of them becomes a free parameter.

## Solution

The augmented matrix represents

$$\begin{aligned} x_1 + 8x_3 - 5x_4 &= 6 \\ x_2 + 4x_3 - 9x_4 &= 3 \\ x_3 + x_4 &= 2 \end{aligned}$$

Set $x_4 = t$ as the free parameter. The last row gives $x_3 = 2 - t$. The second row gives $x_2 = 3 - 4x_3 + 9x_4 = 3 - 4(2 - t) + 9t = -5 + 13t$. The first row gives $x_1 = 6 - 8x_3 + 5x_4 = 6 - 8(2 - t) + 5t = -10 + 13t$.

Hence the system has infinitely many solutions,

$$(x_1, x_2, x_3, x_4) = (-10 + 13t,\ -5 + 13t,\ 2 - t,\ t), \quad t \in \mathbb{R}.$$