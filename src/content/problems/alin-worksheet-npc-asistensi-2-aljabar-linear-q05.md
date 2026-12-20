---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 5
question_label: "(d)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-aljabar-linear-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Solution slide p. 11 concludes that the system is inconsistent and has no solution."
  - "The exercise is labelled (d) in the deck, with no (c) slide."
---

## Problem

Berikut adalah matriks augmented untuk suatu sistem persamaan linear telah direduksi dengan operasi baris hingga mencapai bentuk eselon baris tereduksi (EBT). Selesaikan sistem-sistem berikut.

(d)

$$\left[\begin{array}{ccc|c} 1 & -3 & 7 & 1 \\ 0 & 1 & 4 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

## Hint

Look at the last row before substituting anything.

## Solution

The last row represents $0x_1 + 0x_2 + 0x_3 = 1$, that is, $0 = 1$, which is a contradiction.

Hence the system is inconsistent and has no solution. Equivalently, the coefficient matrix has rank 2 while the augmented matrix has rank 3.