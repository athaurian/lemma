---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 8
question_label: "Contoh spl ekuivalen & solusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The deck's augmented matrix prints the third row as [2 2 0 -8], but the third equation is 2x1 + 2x3 = -8, whose row is [2 0 2 -8]. The printed row contradicts the deck's own EBT and solution, so the solution below uses the row of the equation."
---

## Problem

Contoh spl ekuivalen & solusi.

Spl mudah ditentukan penyelesaiannya jika dalam bentuk ebt. Bagaimana mengubah spl berikut, dalam bentuk matriks diperbesar, ke spl lain yang ekuivalen baris dan dalam bentuk ebt?

Diberikan spl:
$$\begin{aligned} x_1 + x_2 + 8x_3 &= 3 \\ x_1 + x_2 &= -5 \\ 2x_1 + 2x_3 &= -8 \end{aligned}$$

Tentukan penyelesaiannya.

## Hint

Write the augmented matrix, then use elementary row operations to reach reduced echelon form. The right-hand column of the final matrix is the solution.

## Solution

The augmented matrix of the system is
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 1 & 1 & 0 & -5 \\ 2 & 0 & 2 & -8 \end{bmatrix}.$$
Clear the first column below the pivot with $R_2 \leftarrow R_2 - R_1$ and $R_3 \leftarrow R_3 - 2R_1$:
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 0 & 0 & -8 & -8 \\ 0 & -2 & -14 & -14 \end{bmatrix}.$$
Swap $R_2 \leftrightarrow R_3$, then normalize:
$$\begin{bmatrix} 1 & 1 & 8 & 3 \\ 0 & 1 & 7 & 7 \\ 0 & 0 & 1 & 1 \end{bmatrix},$$
using $R_2 \leftarrow -\frac{1}{2}R_2$ and $R_3 \leftarrow -\frac{1}{8}R_3$. Clear upward with $R_1 \leftarrow R_1 - R_2$:
$$\begin{bmatrix} 1 & 0 & 1 & -4 \\ 0 & 1 & 7 & 7 \\ 0 & 0 & 1 & 1 \end{bmatrix},$$
then with $R_1 \leftarrow R_1 - R_3$ and $R_2 \leftarrow R_2 - 7R_3$:
$$\begin{bmatrix} 1 & 0 & 0 & -5 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}.$$
The matrix is now in ebt, hence
$$x_1 = -5, \qquad x_2 = 0, \qquad x_3 = 1.$$
[Verification Note: the deck prints the third row of the augmented matrix as $[2\ 2\ 0\ -8]$, which would contradict the third equation $2x_1 + 2x_3 = -8$ and the printed solution. The row $[2\ 0\ 2\ -8]$ is used here.]
