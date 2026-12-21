---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 2
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Open-ended prompt: the slide asks students to invent an SPL, so the answer below is one valid worked example."
---

## Problem

Latihan: buatlah satu spl sebagai himpunan persamaan-persamaan, kemudian sajikan spl tersebut dalam persamaan matriks, dan matriks diperbesar.

## Hint

Pick any number of unknowns and any number of equations, then read each equation as a row. The same numbers arranged as equations, as a matrix product, and as an augmented matrix describe the same system.

## Solution

Take the system
$$\begin{aligned} x_1 + x_2 + x_3 &= 6 \\ 2x_1 - x_2 + x_3 &= 3 \\ x_1 + 2x_2 - x_3 &= 2 \end{aligned}$$
whose solution is $x_1 = 1$, $x_2 = 2$, $x_3 = 3$.

With
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 2 & -1 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 6 \\ 3 \\ 2 \end{bmatrix},$$
the matrix equation is
$$\begin{bmatrix} 1 & 1 & 1 \\ 2 & -1 & 1 \\ 1 & 2 & -1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 6 \\ 3 \\ 2 \end{bmatrix}.$$
The augmented matrix appends the constant column:
$$\begin{bmatrix} 1 & 1 & 1 & 6 \\ 2 & -1 & 1 & 3 \\ 1 & 2 & -1 & 2 \end{bmatrix}.$$
Substituting $(1, 2, 3)$ checks every equation: $1 + 2 + 3 = 6$, $2 - 2 + 3 = 3$, and $1 + 4 - 3 = 2$.
