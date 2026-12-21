---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 12
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 3: eliminasi Gauss-Jordan.

Tentukan penyelesaian spl berikut ini dengan eliminasi Gauss-Jordan:
$$\begin{aligned} x - 2y &= 4 \\ 2x - 4y &= 5 \end{aligned}$$
Matriks augmented spl direduksi.

## Hint

The second equation is twice the first one in its coefficients but not in its constant, so expect a contradiction. Reduce the augmented matrix and look at the last row.

## Solution

The augmented matrix is
$$\begin{bmatrix} 1 & -2 & 4 \\ 2 & -4 & 5 \end{bmatrix}.$$
Eliminate the first column with $R_2 \leftarrow R_2 - 2R_1$:
$$\begin{bmatrix} 1 & -2 & 4 \\ 0 & 0 & -3 \end{bmatrix}.$$
Normalize with $R_2 \leftarrow -\frac{1}{3}R_2$:
$$\begin{bmatrix} 1 & -2 & 4 \\ 0 & 0 & 1 \end{bmatrix}.$$
The second row reads $0x + 0y = 1$, which is impossible. The spl is tidak konsisten and has no solution.
