---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 14
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 2: eliminasi Gauss-Jordan.

Selesaikan spl berikut dengan eliminasi Gauss-Jordan:
$$\begin{aligned} x_1 + 2x_2 &= 66 \\ x_1 + x_2 &= 39 \\ 2x_1 + 3x_2 &= 105 \\ 2x_1 + x_2 &= 51 \end{aligned}$$
Matriks augmented dari spl di atas direduksi untuk menentukan solusinya.

## Hint

Reduce the augmented matrix to ebt. With more equations than unknowns, a consistent system is settled by the first two pivots, and the remaining rows must become zero rows.

## Solution

The augmented matrix is
$$\begin{bmatrix} 1 & 2 & 66 \\ 1 & 1 & 39 \\ 2 & 3 & 105 \\ 2 & 1 & 51 \end{bmatrix}.$$
Clear the first column: $R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - 2R_1$, $R_4 \leftarrow R_4 - 2R_1$:
$$\begin{bmatrix} 1 & 2 & 66 \\ 0 & -1 & -27 \\ 0 & -1 & -27 \\ 0 & -3 & -81 \end{bmatrix}.$$
Clear the second column below the pivot: $R_3 \leftarrow R_3 - R_2$, $R_4 \leftarrow R_4 - 3R_2$:
$$\begin{bmatrix} 1 & 2 & 66 \\ 0 & -1 & -27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
Normalize with $R_2 \leftarrow -R_2$:
$$\begin{bmatrix} 1 & 2 & 66 \\ 0 & 1 & 27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$
and clear upward with $R_1 \leftarrow R_1 - 2R_2$:
$$\begin{bmatrix} 1 & 0 & 12 \\ 0 & 1 & 27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
The matrix is in ebt, so
$$x_1 = 12, \qquad x_2 = 27.$$
The solution satisfies all four equations, for example $2(12) + 3(27) = 24 + 81 = 105$.
