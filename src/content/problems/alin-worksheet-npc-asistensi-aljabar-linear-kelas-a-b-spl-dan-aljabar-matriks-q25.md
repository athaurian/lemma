---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q25"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 25
question_label: "24"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 51-52)"
rubric_files: []
has_diagram: false
---

## Problem

Reduksikan matriks berikut menjadi EBT dengan metode eliminasi Gauss-Jordan:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 1 \\ 2 & 4 & -2 & 2 \\ 3 & 6 & -3 & 3 \end{array}\right]$$

## Hint

The second and third rows are multiples of the first. What happens to them under elimination, and what does that mean for the variables?

## Solution

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 1 \\ 2 & 4 & -2 & 2 \\ 3 & 6 & -3 & 3 \end{array}\right]$$

$R_{2} \leftarrow R_{2} - 2R_{1}$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 0 \\ 3 & 6 & -3 & 3 \end{array}\right]$$

$R_{3} \leftarrow R_{3} - 3R_{1}$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

This is already in EBT. The equation is $x + 2y - z = 1$, so $x = 1 - 2y + z$. With $y = s$ and $z = t$:

$$x = 1 - 2s + t, \qquad y = s, \qquad z = t, \qquad s, t \in \mathbb{R}.$$

Hasil akhir: $x = 1 - 2s + t$, $y = s$, $z = t$, $s, t \in \mathbb{R}$.
