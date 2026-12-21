---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 6
question_label: "Latihan"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The matrices were transcribed from the slide text boxes, whose runs print the entries in row-major order without the matrix grid."
---

## Problem

Diberikan matriks
$$A = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 0 & 5 \\ 0 & 2 & 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}.$$

Hitung $AB$, $BA$, $AC$, dan $CA$.

## Hint

A product $XY$ is defined only when the number of columns of $X$ equals the number of rows of $Y$, and then it has the rows of $X$ and the columns of $Y$. Entry $(i,j)$ of the product is the dot product of row $i$ of $X$ with column $j$ of $Y$.

## Solution

- $AB = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} 2 & 0 & 5 \\ 0 & 2 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 6 & 5 \\ 4 & -2 & 10 \end{bmatrix}$, a $2 \times 3$ matrix.
- $BA$ is undefined. $B$ is $2 \times 3$ and $A$ is $2 \times 2$, and $3 \ne 2$.
- $AC = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 2 & 3 \end{bmatrix}$.
- $CA = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix} = \begin{bmatrix} 3 & 2 \\ -2 & 1 \end{bmatrix}$.

Since $AC \ne CA$, matrix multiplication is not commutative even when both products are defined.
