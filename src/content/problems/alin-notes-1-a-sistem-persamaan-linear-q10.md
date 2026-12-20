---
id: "alin-notes-1-a-sistem-persamaan-linear-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 10
question_label: "Contoh perkalian matriks"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh perkalian matriks

Bagaimana hasil perkalian matriks berikut

$$\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$$

## Hint

The product of a $3 \times 3$ matrix and a $3 \times 1$ vector is a $3 \times 1$ vector. Each entry is the dot product of one row of the matrix with the vector.

## Solution

Multiply row by column:

$$\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 1 \cdot x_1 + 2 \cdot x_2 + 1 \cdot x_3 \\ 0 \cdot x_1 - 1 \cdot x_2 + 1 \cdot x_3 \\ 4 \cdot x_1 + 2 \cdot x_2 + 1 \cdot x_3 \end{bmatrix} = \begin{bmatrix} x_1 + 2x_2 + x_3 \\ -x_2 + x_3 \\ 4x_1 + 2x_2 + x_3 \end{bmatrix}.$$
