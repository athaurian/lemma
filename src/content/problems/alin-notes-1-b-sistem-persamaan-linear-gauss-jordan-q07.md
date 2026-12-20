---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 7
question_label: "Latihan 2"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 36)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan spl berikut dengan eliminasi Gauss-Jordan

$$
\begin{aligned}
x_1 + 2x_2 &= 66 \\
x_1 + x_2 &= 39 \\
2x_1 + 3x_2 &= 105 \\
2x_1 + x_2 &= 51
\end{aligned}
$$

## Hint

Reduce the $4 \times 3$ augmented matrix to EBT. The last two equations act as consistency checks on the first two.

## Solution

The augmented matrix is

$$\left[\begin{array}{cc|c} 1 & 2 & 66 \\ 1 & 1 & 39 \\ 2 & 3 & 105 \\ 2 & 1 & 51 \end{array}\right]$$

$R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - 2R_1$, $R_4 \leftarrow R_4 - 2R_1$:

$$\left[\begin{array}{cc|c} 1 & 2 & 66 \\ 0 & -1 & -27 \\ 0 & -1 & -27 \\ 0 & -3 & -81 \end{array}\right]$$

$R_2 \leftarrow -R_2$:

$$\left[\begin{array}{cc|c} 1 & 2 & 66 \\ 0 & 1 & 27 \\ 0 & -1 & -27 \\ 0 & -3 & -81 \end{array}\right]$$

$R_3 \leftarrow R_3 + R_2$, $R_4 \leftarrow R_4 + 3R_2$:

$$\left[\begin{array}{cc|c} 1 & 2 & 66 \\ 0 & 1 & 27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right]$$

$R_1 \leftarrow R_1 - 2R_2$:

$$\left[\begin{array}{cc|c} 1 & 0 & 12 \\ 0 & 1 & 27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{array}\right]$$

In EBT, so $x_1 = 12$ and $x_2 = 27$.