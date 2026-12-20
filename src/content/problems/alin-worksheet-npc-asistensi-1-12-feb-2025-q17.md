---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q17"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 17
question_label: "Slide 23"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-12-feb-2025-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan SPL Ax = b sebagai berikut, tentukan solusinya menggunakan OBE (Contoh: X1=2, X2=3, X3=3, apabila SPL tidak konsisten cukup tulis SPL Inkonsisten)

$$\begin{bmatrix} 1 & 3 & 1 \\ 2 & 1 & 3 \\ 1 & -2 & 2 \end{bmatrix}\begin{bmatrix} X_1 \\ X_2 \\ X_3 \end{bmatrix} = \begin{bmatrix} 3 \\ 0 \\ 3 \end{bmatrix}$$

## Hint

Form the augmented matrix and eliminate the first column. Two rows with identical coefficients but different constants signal an inconsistency.

## Solution

Start from the augmented matrix

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 3 \\ 2 & 1 & 3 & 0 \\ 1 & -2 & 2 & 3 \end{array}\right].$$

Eliminate the first column with $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - R_1$:

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 3 \\ 0 & -5 & 1 & -6 \\ 0 & -5 & 1 & 0 \end{array}\right].$$

Now subtract the second row from the third, $R_3 \leftarrow R_3 - R_2$:

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 3 \\ 0 & -5 & 1 & -6 \\ 0 & 0 & 0 & 6 \end{array}\right].$$

The last row says $0X_1 + 0X_2 + 0X_3 = 6$, which is impossible. Equivalently, rows 2 and 3 give $-5X_2 + X_3 = -6$ and $-5X_2 + X_3 = 0$, a contradiction.

Therefore the SPL has no solution: **SPL Inkonsisten**.
