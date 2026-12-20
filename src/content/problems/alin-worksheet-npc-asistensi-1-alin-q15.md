---
id: "alin-worksheet-npc-asistensi-1-alin-q15"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 15
question_label: "Slide 20"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-1-alin-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 20)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan bentuk eselon baris dari SPL di bawah ini

$$\begin{aligned} -x - 2y &= -1 \\ x + 3y + 5z &= -1 \\ 2x + 5y + 4z &= 0 \end{aligned}$$

## Hint

Write the augmented matrix and apply elementary row operations until each leading 1 sits to the right of the one above it. Row echelon form is enough, continuing to reduced form is optional.

## Solution

Start from the augmented matrix

$$\left[\begin{array}{ccc|c} -1 & -2 & 0 & -1 \\ 1 & 3 & 5 & -1 \\ 2 & 5 & 4 & 0 \end{array}\right].$$

Apply $R_1 \leftarrow -R_1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & 0 & 1 \\ 1 & 3 & 5 & -1 \\ 2 & 5 & 4 & 0 \end{array}\right].$$

Then $R_2 \leftarrow R_2 - R_1$ and $R_3 \leftarrow R_3 - 2R_1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & 0 & 1 \\ 0 & 1 & 5 & -2 \\ 0 & 1 & 4 & -2 \end{array}\right].$$

Then $R_3 \leftarrow R_3 - R_2$:

$$\left[\begin{array}{ccc|c} 1 & 2 & 0 & 1 \\ 0 & 1 & 5 & -2 \\ 0 & 0 & -1 & 0 \end{array}\right].$$

This is already in row echelon form. For a cleaner version, apply $R_1 \leftarrow R_1 - 2R_2$ and $R_3 \leftarrow -R_3$:

$$\left[\begin{array}{ccc|c} 1 & 0 & -10 & 5 \\ 0 & 1 & 5 & -2 \\ 0 & 0 & 1 & 0 \end{array}\right].$$

Continuing to reduced row echelon form with $R_1 \leftarrow R_1 + 10R_3$ and $R_2 \leftarrow R_2 - 5R_3$ gives

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 5 \\ 0 & 1 & 0 & -2 \\ 0 & 0 & 1 & 0 \end{array}\right],$$

so $x = 5$, $y = -2$, $z = 0$. The slide marks both the EB and the EBT answers as acceptable, since every EBT matrix is also in EB.
