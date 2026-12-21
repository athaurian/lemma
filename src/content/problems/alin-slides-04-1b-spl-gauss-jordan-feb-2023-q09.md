---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 9
question_label: "Mereduksi matriks augmented"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Mereduksi matriks augmented.

Reduksi matriks diperbesar berikut ke bentuk eselon baris tereduksi dengan operasi baris elementer:
$$\begin{bmatrix} 0 & 2 & 1 & 9 \\ 1 & 2 & 1 & 5 \\ 3 & 6 & 9 & 18 \end{bmatrix}.$$

## Hint

Start by getting a leading 1 into the first row, then clear the column below it. Work left to right, and normalize each pivot before clearing above it.

## Solution

$$
\begin{bmatrix} 0 & 2 & 1 & 9 \\ 1 & 2 & 1 & 5 \\ 3 & 6 & 9 & 18 \end{bmatrix}
\xrightarrow{R_1 \leftrightarrow R_2}
\begin{bmatrix} 1 & 2 & 1 & 5 \\ 0 & 2 & 1 & 9 \\ 3 & 6 & 9 & 18 \end{bmatrix}
\xrightarrow{R_3 \leftarrow R_3 - 3R_1}
\begin{bmatrix} 1 & 2 & 1 & 5 \\ 0 & 2 & 1 & 9 \\ 0 & 0 & 6 & 3 \end{bmatrix}
$$
$$
\xrightarrow{R_2 \leftarrow \frac{1}{2}R_2}
\begin{bmatrix} 1 & 2 & 1 & 5 \\ 0 & 1 & \frac{1}{2} & \frac{9}{2} \\ 0 & 0 & 6 & 3 \end{bmatrix}
\xrightarrow{R_3 \leftarrow \frac{1}{6}R_3}
\begin{bmatrix} 1 & 2 & 1 & 5 \\ 0 & 1 & \frac{1}{2} & \frac{9}{2} \\ 0 & 0 & 1 & \frac{1}{2} \end{bmatrix}
$$
$$
\xrightarrow{R_1 \leftarrow R_1 - 2R_2}
\begin{bmatrix} 1 & 0 & 0 & -4 \\ 0 & 1 & \frac{1}{2} & \frac{9}{2} \\ 0 & 0 & 1 & \frac{1}{2} \end{bmatrix}
\xrightarrow{R_2 \leftarrow R_2 - \frac{1}{2}R_3}
\begin{bmatrix} 1 & 0 & 0 & -4 \\ 0 & 1 & 0 & \frac{17}{4} \\ 0 & 0 & 1 & \frac{1}{2} \end{bmatrix}.
$$

The final matrix is in bentuk eselon baris tereduksi.
