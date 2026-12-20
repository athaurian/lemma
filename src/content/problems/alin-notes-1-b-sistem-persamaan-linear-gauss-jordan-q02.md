---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 2
question_label: "Latihan (Penyajian spl)"
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: buatlah satu spl sebagai himpunan persamaan-persamaan, kemudian sajikan spl tersebut dalam persamaan matriks, dan matriks diperbesar.

## Hint

Pick any linear equations you like, then read off the coefficients: one row per equation, one column per unknown, and each constant in the last column.

## Solution

One example. Take the SPL

$$
\begin{aligned}
x_1 + x_2 - x_3 &= 2 \\
2x_1 - x_2 &= 1 \\
x_2 + 3x_3 &= 5
\end{aligned}
$$

Writing every equation with all three unknowns,

$$
\begin{aligned}
1x_1 + 1x_2 + (-1)x_3 &= 2 \\
2x_1 + (-1)x_2 + 0x_3 &= 1 \\
0x_1 + 1x_2 + 3x_3 &= 5
\end{aligned}
$$

the matrix equation is

$$
\begin{pmatrix} 1 & 1 & -1 \\ 2 & -1 & 0 \\ 0 & 1 & 3 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
=
\begin{pmatrix} 2 \\ 1 \\ 5 \end{pmatrix}
$$

and the augmented matrix is

$$
\left[\begin{array}{ccc|c}
1 & 1 & -1 & 2 \\
2 & -1 & 0 & 1 \\
0 & 1 & 3 & 5
\end{array}\right].
$$

The same recipe works for any SPL: one row per equation, one column per unknown, constants in the last column. Since the exercise asks you to build your own SPL, any other example is equally correct as long as the matrix equation and the augmented matrix match it.