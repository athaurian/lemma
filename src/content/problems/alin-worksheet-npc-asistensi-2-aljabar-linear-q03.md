---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 3
question_label: "(a)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-aljabar-linear-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Solution slide p. 7 gives the same unique solution: x1 = -37, x2 = -8, x3 = 5."
  - "The printed matrix is in row echelon form rather than fully reduced, so the solution back-substitutes directly."
---

## Problem

Berikut adalah matriks augmented untuk suatu sistem persamaan linear telah direduksi dengan operasi baris hingga mencapai bentuk eselon baris tereduksi (EBT). Selesaikan sistem-sistem berikut.

(a)

$$\left[\begin{array}{ccc|c} 1 & -3 & 4 & 7 \\ 0 & 1 & 2 & 2 \\ 0 & 0 & 1 & 5 \end{array}\right]$$

## Hint

The last row already fixes $x_3$. Substitute upward, one row at a time.

## Solution

The augmented matrix represents

$$\begin{aligned} x_1 - 3x_2 + 4x_3 &= 7 \\ x_2 + 2x_3 &= 2 \\ x_3 &= 5 \end{aligned}$$

From the last row, $x_3 = 5$. Substituting into the second row, $x_2 + 2(5) = 2$, so $x_2 = -8$. Substituting both into the first row, $x_1 - 3(-8) + 4(5) = 7$, so $x_1 + 24 + 20 = 7$ and $x_1 = -37$.

Check: $1(-37) - 3(-8) + 4(5) = -37 + 24 + 20 = 7$ and $1(-8) + 2(5) = 2$.

The system has exactly one solution, $(x_1, x_2, x_3) = (-37, -8, 5)$.