---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
question_number: 18
question_label: "Spl homogen dengan tak hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 54)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Diberikan spl homogen berikut:
$$\begin{aligned} x + y - 3z &= 0 \\ 2x + y - 4z &= 0 \\ 4x + 2y - 8z &= 0 \end{aligned}$$
Tentukan penyelesaian spl tersebut. Tuliskan parameter utama dan parameter bebasnya, dan tentukan apakah spl mempunyai penyelesaian nontrivial.

## Hint

The augmented matrix of a homogeneous system has a zero constant column, so row operations only touch the coefficient columns. Reduce the coefficient matrix to ebt and read which unknowns are free.

## Solution

The augmented matrix is
$$\begin{bmatrix} 1 & 1 & -3 & 0 \\ 2 & 1 & -4 & 0 \\ 4 & 2 & -8 & 0 \end{bmatrix}.$$
With $R_2 \leftarrow R_2 - 2R_1$ and $R_3 \leftarrow R_3 - 4R_1$:
$$\begin{bmatrix} 1 & 1 & -3 & 0 \\ 0 & -1 & 2 & 0 \\ 0 & -2 & 4 & 0 \end{bmatrix}.$$
With $R_3 \leftarrow R_3 - 2R_2$:
$$\begin{bmatrix} 1 & 1 & -3 & 0 \\ 0 & -1 & 2 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
With $R_2 \leftarrow -R_2$ and then $R_1 \leftarrow R_1 - R_2$:
$$\begin{bmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
The leading 1s are in columns 1 and 2, so $x$ and $y$ are the parameter utama and $z$ is the parameter bebas. Writing $z = a$:
$$x = a, \qquad y = 2a, \qquad z = a.$$
Because there is a free parameter, the system has infinitely many solutions, including the nontrivial ones for $a \neq 0$. A homogeneous system always has the trivial solution $(0,0,0)$, and it has a nontrivial solution if and only if it has at least one free parameter.
