---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q24"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 24
question_label: "23"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 49-50)"
rubric_files: []
has_diagram: false
---

## Problem

Reduksikan matriks berikut menjadi EBT dengan metode eliminasi Gauss-Jordan:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & 3 & 1 & 14 \\ 1 & 2 & 3 & 14 \end{array}\right]$$

## Hint

Use the leading $1$ in the first row to clear its column, then work down to a leading $1$ in the second row, and finally clear upward.

## Solution

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & 3 & 1 & 14 \\ 1 & 2 & 3 & 14 \end{array}\right]$$

$R_{2} \leftarrow R_{2} - 2R_{1}$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & 2 \\ 1 & 2 & 3 & 14 \end{array}\right]$$

$R_{3} \leftarrow R_{3} - R_{1}$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & 2 \\ 0 & 1 & 2 & 8 \end{array}\right]$$

$R_{3} \leftarrow R_{3} - R_{2}$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 3 & 6 \end{array}\right]$$

$R_{3} \leftarrow \tfrac{1}{3} R_{3}$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

$R_{2} \leftarrow R_{2} + R_{3}$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 0 & 1 & 0 & 4 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

$R_{1} \leftarrow R_{1} - R_{3}$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 0 & 4 \\ 0 & 1 & 0 & 4 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

$R_{1} \leftarrow R_{1} - R_{2}$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 4 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

Hasil akhir: $x = 0$, $y = 4$, $z = 2$.
