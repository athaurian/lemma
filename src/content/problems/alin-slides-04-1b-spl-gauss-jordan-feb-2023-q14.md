---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 14
question_label: "SPL dengan tak hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

SPL dengan tak hingga banyak penyelesaian.

Matriks diperbesar spl dalam bentuk ebt:
$$\begin{bmatrix} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{bmatrix}.$$

Tentukan penyelesaian umum spl tersebut. Jika $x_4 = t$, nyatakan $x_1$, $x_2$ dan $x_3$ dalam $t$. Tentukan juga penyelesaian khusus untuk $t = 2$.

## Hint

Columns without a leading 1 belong to free parameters. Solve each row for its leading unknown and substitute the free parameter.

## Solution

The leading 1s are in columns 1, 2 and 3, so $x_1, x_2, x_3$ are parameter utama and $x_4$ is parameter bebas. Reading the rows:
$$\begin{aligned} x_1 + 8x_4 &= 2 \\ x_2 + 3x_4 &= 0 \\ x_3 + 2x_4 &= 4 \end{aligned}$$
With $x_4 = t$:
$$x_1 = 2 - 8t, \qquad x_2 = -3t, \qquad x_3 = 4 - 2t, \qquad x_4 = t.$$
For $t = 2$ the particular solution is
$$x_1 = -14, \qquad x_2 = -6, \qquad x_3 = 0, \qquad x_4 = 2.$$
