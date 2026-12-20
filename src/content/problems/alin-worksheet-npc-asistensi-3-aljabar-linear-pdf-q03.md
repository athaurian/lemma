---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 3
question_label: "Slide 8"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (p. 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 8 prints the instruction and matrix A, with a handwritten solution below. Slide 9 repeats the same exercise for matrix B (entry q04)."
---

## Problem

Cari invers dari matriks-matriks di bawah ini menggunakan OBE.

$$A = \begin{bmatrix} 2 & 3 \\ 1 & 4 \end{bmatrix}$$

## Hint

For a $2 \times 2$ matrix, row-reducing $[A \mid I]$ needs only three kinds of operations: scale a row, subtract a multiple of one row from another, and swap rows.

## Solution

$$\left[\begin{array}{cc|cc} 2 & 3 & 1 & 0 \\ 1 & 4 & 0 & 1 \end{array}\right]$$

Apply $R_1 \leftarrow \frac{1}{2}R_1$:

$$\left[\begin{array}{cc|cc} 1 & \frac{3}{2} & \frac{1}{2} & 0 \\ 1 & 4 & 0 & 1 \end{array}\right]$$

Apply $R_2 \leftarrow R_2 - R_1$:

$$\left[\begin{array}{cc|cc} 1 & \frac{3}{2} & \frac{1}{2} & 0 \\ 0 & \frac{5}{2} & -\frac{1}{2} & 1 \end{array}\right]$$

Apply $R_2 \leftarrow \frac{2}{5}R_2$:

$$\left[\begin{array}{cc|cc} 1 & \frac{3}{2} & \frac{1}{2} & 0 \\ 0 & 1 & -\frac{1}{5} & \frac{2}{5} \end{array}\right]$$

Apply $R_1 \leftarrow R_1 - \frac{3}{2}R_2$:

$$\left[\begin{array}{cc|cc} 1 & 0 & \frac{4}{5} & -\frac{3}{5} \\ 0 & 1 & -\frac{1}{5} & \frac{2}{5} \end{array}\right]$$

Therefore

$$A^{-1} = \begin{bmatrix} \frac{4}{5} & -\frac{3}{5} \\ -\frac{1}{5} & \frac{2}{5} \end{bmatrix},$$

which matches $\frac{1}{\det A}\begin{bmatrix} 4 & -3 \\ -1 & 2 \end{bmatrix}$ with $\det A = 5$.