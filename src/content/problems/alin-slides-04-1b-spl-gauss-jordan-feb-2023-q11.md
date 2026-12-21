---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 11
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide is over-determined: four equations in two unknowns."
---

## Problem

Latihan 2: eliminasi Gauss-Jordan.

Selesaikan spl berikut dengan eliminasi Gauss-Jordan:
$$\begin{aligned} x_1 + 2x_2 &= 66 \\ x_1 + x_2 &= 39 \\ 2x_1 + 3x_2 &= 105 \\ 2x_1 + x_2 &= 51 \end{aligned}$$
Matriks augmented dari spl di atas direduksi untuk menentukan solusinya.

## Hint

The system has more equations than unknowns. Reduce the augmented matrix until the first two columns are pivot columns, and expect the remaining rows to become zero rows if the system is consistent.

## Solution

The augmented matrix is
$$\begin{bmatrix} 1 & 2 & 66 \\ 1 & 1 & 39 \\ 2 & 3 & 105 \\ 2 & 1 & 51 \end{bmatrix}.$$
Eliminate the first column with $R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - 2R_1$ and $R_4 \leftarrow R_4 - 2R_1$:
$$\begin{bmatrix} 1 & 2 & 66 \\ 0 & -1 & -27 \\ 0 & -1 & -27 \\ 0 & -3 & -81 \end{bmatrix}.$$
Use $R_3 \leftarrow R_3 - R_2$ and $R_4 \leftarrow R_4 - 3R_2$:
$$\begin{bmatrix} 1 & 2 & 66 \\ 0 & -1 & -27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
Finally $R_2 \leftarrow -R_2$ and $R_1 \leftarrow R_1 - 2R_2$:
$$\begin{bmatrix} 1 & 0 & 12 \\ 0 & 1 & 27 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$
so the unique solution is
$$x_1 = 12, \qquad x_2 = 27.$$
Check: $12 + 2 \cdot 27 = 66$, $12 + 27 = 39$, $2 \cdot 12 + 3 \cdot 27 = 105$ and $2 \cdot 12 + 27 = 51$.
