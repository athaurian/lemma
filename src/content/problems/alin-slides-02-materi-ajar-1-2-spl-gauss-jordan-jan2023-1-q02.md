---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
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
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Open-ended prompt: the slide asks students to invent an SPL, so the answer below is one valid worked example."
---

## Problem

Latihan: buatlah satu spl disajikan sebagai himpunan persamaan-persamaan, kemudian sajikan spl tersebut dalam persamaan matriks, dan matriks diperbesar, serta kombinasi linear kolom-kolom matriks koefisien.

## Hint

Pick as many unknowns as you like, then read each equation as a row. The same numbers arranged three ways give the three presentations.

## Solution

Take the system
$$\begin{aligned} x_1 + 2x_2 &= 5 \\ 3x_1 - x_2 &= 1 \end{aligned}$$
with solution $x_1 = 1$, $x_2 = 2$.

As a matrix equation, with $A = \begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 5 \\ 1 \end{bmatrix}$:
$$\begin{bmatrix} 1 & 2 \\ 3 & -1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 5 \\ 1 \end{bmatrix}.$$

The augmented matrix appends the constant column:
$$\begin{bmatrix} 1 & 2 & 5 \\ 3 & -1 & 1 \end{bmatrix}.$$

As a linear combination of the columns of $A$:
$$x_1 \begin{bmatrix} 1 \\ 3 \end{bmatrix} + x_2 \begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 5 \\ 1 \end{bmatrix}.$$

Substituting $x_1 = 1$, $x_2 = 2$ gives $\begin{bmatrix} 1 \\ 3 \end{bmatrix} + 2\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} 5 \\ 1 \end{bmatrix}$, which matches the right-hand side.
