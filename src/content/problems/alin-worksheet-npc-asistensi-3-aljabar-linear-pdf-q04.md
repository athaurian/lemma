---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 4
question_label: "Slide 9"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 9 prints only the matrix B and a handwritten solution. The instruction is the one printed on slide 8, 'Cari invers dari matriks-matriks di bawah ini menggunakan OBE'."
---

## Problem

Cari invers dari matriks-matriks di bawah ini menggunakan OBE.

$$B = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{bmatrix}$$

## Hint

Work on $[B \mid I]$. The first column is already almost reduced, so use the first row to clear the entry below the pivot, then continue with the second pivot.

## Solution

$$\left[\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\ 0 & 1 & 4 & 0 & 1 & 0 \\ 5 & 6 & 0 & 0 & 0 & 1 \end{array}\right]$$

Apply $R_3 \leftarrow R_3 - 5R_1$:

$$\left[\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\ 0 & 1 & 4 & 0 & 1 & 0 \\ 0 & -4 & -15 & -5 & 0 & 1 \end{array}\right]$$

Apply $R_3 \leftarrow R_3 + 4R_2$:

$$\left[\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\ 0 & 1 & 4 & 0 & 1 & 0 \\ 0 & 0 & 1 & -5 & 4 & 1 \end{array}\right]$$

- $R_2 \leftarrow R_2 - 4R_3$
- $R_1 \leftarrow R_1 - 2R_2$

$$\left[\begin{array}{ccc|ccc} 1 & 0 & 3 & -39 & 30 & 8 \\ 0 & 1 & 0 & 20 & -15 & -4 \\ 0 & 0 & 1 & -5 & 4 & 1 \end{array}\right]$$

Apply $R_1 \leftarrow R_1 - 3R_3$:

$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & -24 & 18 & 5 \\ 0 & 1 & 0 & 20 & -15 & -4 \\ 0 & 0 & 1 & -5 & 4 & 1 \end{array}\right]$$

Therefore

$$B^{-1} = \begin{bmatrix} -24 & 18 & 5 \\ 20 & -15 & -4 \\ -5 & 4 & 1 \end{bmatrix}.$$

Note that $\det B = 1$, so the integer entries of $B^{-1}$ are expected.