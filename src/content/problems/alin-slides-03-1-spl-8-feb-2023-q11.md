---
id: "alin-slides-03-1-spl-8-feb-2023-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 11
question_label: "SPL dan perkalian matriks"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 38)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

SPL dan perkalian matriks. Nyatakan sebagai perkalian matriks
$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

## Hint

Put the coefficients of each equation in one row of a matrix, the unknowns in a column vector, and the constants in another column vector.

## Solution

The coefficient matrix collects the coefficients of $x_1, x_2, x_3$ row by row. The second equation has no $x_1$ term, so its coefficient is $0$:
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix}, \qquad \mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}, \qquad \mathbf{b} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$

The SPL is the matrix equation $A\mathbf{x} = \mathbf{b}$:
$$\begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}.$$

The augmented matrix is
$$[A \mid \mathbf{b}] = \left[\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right].$$
