---
id: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 1.2 SPL Gauss-Jordan"
paper_slug: "alin-notes-materi-ajar-1-2-spl-gauss-jordan-agt-2023"
question_number: 2
question_label: "Latihan (penyajian spl)"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 1_2 SPL Gauss-Jordan Agt 2023.pdf (p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: buatlah satu spl sebagai himpunan persamaan-persamaan, kemudian sajikan spl tersebut dalam persamaan matriks, dan matriks diperbesar.

## Hint

Choose any linear equations, then read off the coefficients: one row per equation, one column per unknown, and each constant in the last column.

## Solution

One valid example. Take the spl

$$
\begin{aligned}
2x_1 + x_2 - x_3 &= 3 \\
x_1 - x_2 + 2x_3 &= 0 \\
3x_1 + x_2 + x_3 &= 8
\end{aligned}
$$

Writing every equation with all three unknowns,

$$
\begin{aligned}
2x_1 + 1x_2 + (-1)x_3 &= 3 \\
1x_1 + (-1)x_2 + 2x_3 &= 0 \\
3x_1 + 1x_2 + 1x_3 &= 8
\end{aligned}
$$

the matrix equation is

$$
\begin{pmatrix} 2 & 1 & -1 \\ 1 & -1 & 2 \\ 3 & 1 & 1 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
=
\begin{pmatrix} 3 \\ 0 \\ 8 \end{pmatrix}
$$

and the augmented matrix is

$$
\left[\begin{array}{ccc|c}
2 & 1 & -1 & 3 \\
1 & -1 & 2 & 0 \\
3 & 1 & 1 & 8
\end{array}\right].
$$

The recipe is the same for every spl: one row per equation, one column per unknown, constants in the last column. Since the exercise asks for your own spl, any other example is equally correct as long as its matrix equation and augmented matrix match it.
