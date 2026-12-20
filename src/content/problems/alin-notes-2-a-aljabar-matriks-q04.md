---
id: "alin-notes-2-a-aljabar-matriks-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 4
question_label: "Hitung AB, BA, AC, CA"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-a-aljabar-matriks-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 18)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

Hitung $AB$, $BA$, $AC$, $CA$.

$$A = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 0 & 5 \\ 0 & 2 & 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}$$

## Hint

Before multiplying, check the inner dimensions: $XY$ is defined only when the number of columns of $X$ equals the number of rows of $Y$.

## Solution

$A$ is $2 \times 2$, $B$ is $2 \times 3$, and $C$ is $2 \times 2$.

$$AB = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix} \begin{bmatrix} 2 & 0 & 5 \\ 0 & 2 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 6 & 5 \\ 4 & -2 & 10 \end{bmatrix}$$

$BA$ is not defined. $B$ has $3$ columns and $A$ has $2$ rows, so the inner dimensions do not match.

$$AC = \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 2 & 3 \end{bmatrix}$$

$$CA = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix} \begin{bmatrix} 1 & 3 \\ 2 & -1 \end{bmatrix} = \begin{bmatrix} 3 & 2 \\ -2 & 1 \end{bmatrix}$$
