---
id: "alin-worksheet-npc-asistensi-1-alin-q22"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 22
question_label: "Slide 28"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-alin-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 28)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The handwritten solution on the slide is an embedded image. The solution below follows the same row operations."
---

## Problem

Selesaikan SPL berikut dengan eliminasi Gauss-Jordan

$$\begin{aligned} 2x_1 + 3x_2 &= 8 \\ 3x_1 + 9x_2 &= 21 \end{aligned}$$

## Hint

Form the augmented matrix and reduce it to reduced row echelon form: clear above the pivots as well as below them.

## Solution

Start with the augmented matrix

$$\left[\begin{array}{cc|c} 2 & 3 & 8 \\ 3 & 9 & 21 \end{array}\right].$$

Apply $R_1 \leftarrow \frac{1}{2}R_1$:

$$\left[\begin{array}{cc|c} 1 & \frac{3}{2} & 4 \\ 3 & 9 & 21 \end{array}\right].$$

Then $R_2 \leftarrow R_2 - 3R_1$:

$$\left[\begin{array}{cc|c} 1 & \frac{3}{2} & 4 \\ 0 & \frac{9}{2} & 9 \end{array}\right].$$

Then $R_2 \leftarrow \frac{2}{9}R_2$:

$$\left[\begin{array}{cc|c} 1 & \frac{3}{2} & 4 \\ 0 & 1 & 2 \end{array}\right].$$

Finally $R_1 \leftarrow R_1 - \frac{3}{2}R_2$:

$$\left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & 2 \end{array}\right].$$

So $x_1 = 1$ and $x_2 = 2$. Check: $2(1) + 3(2) = 8$ and $3(1) + 9(2) = 21$.
