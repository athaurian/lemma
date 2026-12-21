---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 16
question_label: "Spl homogen: tak hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 46)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Spl homogen: tak hingga banyak penyelesaian.

Diberikan spl homogen berikut:
$$\begin{aligned} x + y - 3z &= 0 \\ 2x + y - 4z &= 0 \\ 4x + 2y - 8z &= 0 \end{aligned}$$
Tentukan penyelesaiannya.

## Hint

Every homogeneous system is consistent because the zero vector solves it. Reduce the augmented matrix and decide whether a free parameter remains. If it does, nontrivial solutions appear.

## Solution

The augmented matrix is
$$\begin{bmatrix} 1 & 1 & -3 & 0 \\ 2 & 1 & -4 & 0 \\ 4 & 2 & -8 & 0 \end{bmatrix}.$$
Eliminate the first column with $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - 4R_1$:
$$\begin{bmatrix} 1 & 1 & -3 & 0 \\ 0 & -1 & 2 & 0 \\ 0 & -2 & 4 & 0 \end{bmatrix}.$$
Use $R_3 \leftarrow R_3 - 2R_2$:
$$\begin{bmatrix} 1 & 1 & -3 & 0 \\ 0 & -1 & 2 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Finally $R_2 \leftarrow -R_2$ and $R_1 \leftarrow R_1 - R_2$:
$$\begin{bmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Column 3 has no leading 1, so $z$ is a free parameter. With $z = a$:
$$x = a, \qquad y = 2a, \qquad z = a.$$
This contains the trivial solution ($a = 0$) and infinitely many nontrivial ones, so the homogeneous system has a nontrivial solution because it has at least one free parameter.
