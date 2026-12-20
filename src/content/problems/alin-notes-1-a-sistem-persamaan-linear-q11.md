---
id: "alin-notes-1-a-sistem-persamaan-linear-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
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
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

SPL dan perkalian matriks

Nyatakan sebagai perkalian matriks

$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

## Hint

Collect the coefficients of each equation into one row of a matrix, the unknowns into a column vector, and the right-hand sides into another column vector.

## Solution

Each equation contributes one row of $A$ formed by its coefficients, and the right-hand sides form the vector $b$:

$$\underbrace{\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}}_{A} \underbrace{\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}}_{x} = \underbrace{\begin{bmatrix} 6 \\ 1 \\ 4 \end{bmatrix}}_{b}.$$

The same information as an augmented matrix $[A \mid b]$ is

$$\left(\begin{array}{ccc|c} 1 & 2 & 1 & 6 \\ 0 & -1 & 1 & 1 \\ 4 & 2 & 1 & 4 \end{array}\right).$$
