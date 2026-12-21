---
id: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (bagian 2) (Materi Ajar 1_2, Jan 2023)"
paper_slug: "alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1"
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
verification_script: "pipeline/verify/alin-slides-02-materi-ajar-1-2-spl-gauss-jordan-jan2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/02_Materi Ajar 1_2 SPL Gauss-Jordan  Jan2023 (1).pdf (pp. 6-7)"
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

Sajikan spl tersebut dalam bentuk persamaan matriks $A\mathbf{x} = \mathbf{b}$, matriks diperbesar (augmented), dan kombinasi linear kolom-kolom matriks koefisien.

## Hint

Read each equation as one row: its coefficients fill one row of the coefficient matrix, and its constant becomes one entry of $\mathbf{b}$. The product $A\mathbf{x}$ is by definition a linear combination of the columns of $A$ weighted by the unknowns.

## Solution

The coefficient matrix collects the coefficients of $x_1, x_2, x_3$, one row per equation:
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$
The matrix equation is $A\mathbf{x} = \mathbf{b}$:
$$\begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$
The augmented matrix appends $\mathbf{b}$ as a fourth column:
$$\begin{bmatrix} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{bmatrix}.$$
Finally, $A\mathbf{x}$ is the linear combination of the columns of $A$:
$$x_1 \begin{bmatrix} 1 \\ 0 \\ 4 \end{bmatrix} + x_2 \begin{bmatrix} 2 \\ -1 \\ 2 \end{bmatrix} + x_3 \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$
