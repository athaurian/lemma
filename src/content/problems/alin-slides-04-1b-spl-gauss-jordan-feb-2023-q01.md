---
id: "alin-slides-04-1b-spl-gauss-jordan-feb-2023-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (04_1b SPL Gauss-Jordan, Feb 2023)"
paper_slug: "alin-slides-04-1b-spl-gauss-jordan-feb-2023"
question_number: 1
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-04-1b-spl-gauss-jordan-feb-2023-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/04_1b SPL Gauss-Jordan  Feb 2023.pptx (slide 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Penyajian spl dengan persamaan matriks.

Diberikan spl:
$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

Sajikan spl tersebut dalam persamaan matriks dan dalam matriks diperbesar (augmented), beserta matriks koefisiennya.

## Hint

Read each equation as one row: its coefficients fill one row of the coefficient matrix, and its constant becomes one entry of the constant vector.

## Solution

The coefficient matrix collects the coefficients of the three unknowns, one row per equation, and the constant vector collects the right-hand sides:
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$
The matrix equation is $A\mathbf{x} = \mathbf{b}$:
$$\begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$
The augmented matrix appends $\mathbf{b}$ as a fourth column:
$$\begin{bmatrix} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{bmatrix}.$$
Since $\det A = 9 \neq 0$, the system has the unique solution $x_1 = -\frac{2}{3}$, $x_2 = \frac{17}{9}$, $x_3 = \frac{26}{9}$.
