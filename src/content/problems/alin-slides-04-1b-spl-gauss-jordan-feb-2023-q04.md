---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 4
question_label: "Bagaimana penyelesaian SPL 1, 2 dan 3?"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Perhatikan ketiga spl dalam bentuk matriks diperbesar berikut:

1. $\begin{bmatrix} 1 & 0 & 0 & 8 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{bmatrix}$

2. $\begin{bmatrix} 1 & 0 & 5 \\ 0 & 1 & 7 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$

3. $\begin{bmatrix} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{bmatrix}$

Bagaimana penyelesaian spl 1, 2 dan 3? Bagaimana karakteristik bentuk matriks-matriks diperbesar tersebut?

## Hint

Each leading 1 fixes one unknown, and every column without a leading 1 belongs to a free parameter. Read each row as an equation and move the free terms to the right-hand side.

## Solution

All three matrices are in reduced row echelon form: each nonzero row starts with a leading 1, the leading 1 of a lower row is further right, zero rows sit at the bottom, and every entry above a leading 1 is zero.

1. The matrix is $3 \times 4$ with leading 1s in columns 1, 2, 3:
$$x_1 = 8, \qquad x_2 = 3, \qquad x_3 = 2.$$
The solution is unique.

2. The matrix is $4 \times 3$ with leading 1s in columns 1 and 2:
$$x_1 = 5, \qquad x_2 = 7.$$
The zero rows add the harmless equations $0 = 0$, so the solution is unique.

3. The matrix is $3 \times 5$ with leading 1s in columns 1, 2, 3, so $x_1, x_2, x_3$ are the main parameters and $x_4$ is free. Reading the rows:
$$\begin{aligned} x_1 + 8x_4 &= 2 \\ x_2 + 3x_4 &= 0 \\ x_3 + 2x_4 &= 4 \end{aligned}$$
With $x_4 = t$:
$$x_1 = 2 - 8t, \qquad x_2 = -3t, \qquad x_3 = 4 - 2t, \qquad x_4 = t,$$
so there are infinitely many solutions, one for each value of $t$.

The common characteristics are the four defining conditions of reduced row echelon form: leading entries equal to 1, leading 1s moving right down the rows, zero rows at the bottom, and zeros in every other entry of a leading column.
