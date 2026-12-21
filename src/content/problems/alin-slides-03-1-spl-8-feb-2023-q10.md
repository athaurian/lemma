---
id: "alin-slides-03-1-spl-8-feb-2023-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Sistem Persamaan Linear (03_1 SPL, 8 Feb 2023)"
paper_slug: "alin-slides-03-1-spl-8-feb-2023"
question_number: 10
question_label: "Contoh perkalian matriks"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-03-1-spl-8-feb-2023-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/03_1 SPL 8 Feb 2023.pptx (slide 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the 03_1 SPL deck."
---

## Problem

Contoh perkalian matriks. Bagaimana hasil perkalian matriks berikut?
$$\begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$$

## Hint

The entry in row $i$ of the product is the dot product of row $i$ of the matrix with the column vector.

## Solution

Multiply each row by the column vector:
$$\begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 1 \cdot x_1 + 2 \cdot x_2 + 1 \cdot x_3 \\ 0 \cdot x_1 - 1 \cdot x_2 + 1 \cdot x_3 \\ 4 \cdot x_1 + 2 \cdot x_2 + 1 \cdot x_3 \end{bmatrix} = \begin{bmatrix} x_1 + 2x_2 + x_3 \\ -x_2 + x_3 \\ 4x_1 + 2x_2 + x_3 \end{bmatrix}.$$

The product is a column vector with three entries. Each entry is a linear combination of $x_1, x_2, x_3$.
