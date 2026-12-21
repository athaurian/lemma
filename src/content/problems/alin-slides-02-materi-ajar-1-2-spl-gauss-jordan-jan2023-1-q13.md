---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 13
question_label: "Prosedur eliminasi Gauss-Jordan"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (pp. 39-46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Prosedur eliminasi Gauss-Jordan.

Diberikan spl
$$\begin{aligned} x_1 + x_2 + x_3 &= 4 \\ 4x_1 + x_2 + 2x_3 &= 4 \\ 10x_1 + 10x_2 + 10x_3 &= 40 \\ 2x_2 &= 4 \end{aligned}$$
dengan matriks augmented
$$A = \begin{bmatrix} 1 & 1 & 1 & 4 \\ 4 & 1 & 2 & 4 \\ 10 & 10 & 10 & 40 \\ 0 & 2 & 0 & 4 \end{bmatrix}.$$

Lakukan prosedur eliminasi Gauss-Jordan: tentukan kolom pertama yang memuat entri tak nol, jadikan elemen pertamanya bukan nol, nolkan semua entri di bawahnya, ulangi sampai diperoleh bentuk matriks segitiga atas, lalu jadikan semua elemen utama 1 dan nolkan entri di atasnya. Tentukan penyelesaian spl.

## Hint

Work column by column from the left. Use the top nonzero entry as a pivot to clear the entries below it, then normalize each pivot to 1 and clear upward.

## Solution

Start from the augmented matrix
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 4 & 1 & 2 & 4 \\ 10 & 10 & 10 & 40 \\ 0 & 2 & 0 & 4 \end{bmatrix}.$$
Clear column 1 below the first pivot with $R_2 \leftarrow R_2 - 4R_1$ and $R_3 \leftarrow R_3 - 10R_1$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & 0 & 0 \\ 0 & 2 & 0 & 4 \end{bmatrix}.$$
The second column has a nonzero entry in row 4, so use $R_4 \leftarrow 3R_4 + 2R_2$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & -4 & -12 \end{bmatrix}.$$
Swap the zero row to the bottom, $R_3 \leftrightarrow R_4$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & -3 & -2 & -12 \\ 0 & 0 & -4 & -12 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
This is upper triangular. Normalize the pivots with $R_2 \leftarrow -\frac{1}{3}R_2$ and $R_3 \leftarrow -\frac{1}{4}R_3$:
$$\begin{bmatrix} 1 & 1 & 1 & 4 \\ 0 & 1 & \frac{2}{3} & 4 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Clear upward, first with $R_1 \leftarrow R_1 - R_2$:
$$\begin{bmatrix} 1 & 0 & \frac{1}{3} & 0 \\ 0 & 1 & \frac{2}{3} & 4 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix},$$
then with $R_1 \leftarrow R_1 - \frac{1}{3}R_3$ and $R_2 \leftarrow R_2 - \frac{2}{3}R_3$:
$$\begin{bmatrix} 1 & 0 & 0 & -1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The matrix is now in ebt, so
$$x_1 = -1, \qquad x_2 = 2, \qquad x_3 = 3.$$
