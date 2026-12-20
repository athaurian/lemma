---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q22"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 22
question_label: "Slide 28"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-12-feb-2025-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 28)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan SPL berikut dengan eliminasi Gauss-Jordan

$$\begin{aligned} 2x_1 + 3x_2 &= 8 \\ 3x_1 + 9x_2 &= 21 \end{aligned}$$

## Hint

Form the augmented matrix and reduce it completely: eliminate below the pivots first, then above them, until the coefficient part is the identity.

## Solution

Start from

$$\left[\begin{array}{cc|c} 2 & 3 & 8 \\ 3 & 9 & 21 \end{array}\right].$$

Normalize the first pivot with $R_1 \leftarrow \tfrac{1}{2}R_1$:

$$\left[\begin{array}{cc|c} 1 & \tfrac{3}{2} & 4 \\ 3 & 9 & 21 \end{array}\right].$$

Eliminate below it with $R_2 \leftarrow R_2 - 3R_1$:

$$\left[\begin{array}{cc|c} 1 & \tfrac{3}{2} & 4 \\ 0 & \tfrac{9}{2} & 9 \end{array}\right].$$

Normalize the second pivot with $R_2 \leftarrow \tfrac{2}{9}R_2$:

$$\left[\begin{array}{cc|c} 1 & \tfrac{3}{2} & 4 \\ 0 & 1 & 2 \end{array}\right].$$

Eliminate above it with $R_1 \leftarrow R_1 - \tfrac{3}{2}R_2$:

$$\left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & 2 \end{array}\right].$$

Therefore $x_1 = 1$ and $x_2 = 2$. Check: $2(1) + 3(2) = 8$ and $3(1) + 9(2) = 21$.
