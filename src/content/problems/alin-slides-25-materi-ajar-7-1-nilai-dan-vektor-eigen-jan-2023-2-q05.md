---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 5
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 20)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 4: menentukan nilai eigen

Tentukan semua nilai eigen dari matriks persegi $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{bmatrix}$

## Hint

Expand $\det(A - \lambda I)$ along the first row, then factor the resulting cubic.

## Solution

Step 1. Form the characteristic equation $\det(A - \lambda I) = 0$:

$$\det(A - \lambda I) = \det\begin{bmatrix} 1 - \lambda & 1 & 1 \\ 0 & 3 - \lambda & 3 \\ -2 & 1 & 1 - \lambda \end{bmatrix} = (1 - \lambda)^2(3 - \lambda) - 6 + 2(3 - \lambda) - 3(1 - \lambda).$$

Step 2. Simplify the characteristic polynomial:

$$(1 - \lambda)^2(3 - \lambda) - 6 + 2(3 - \lambda) - 3(1 - \lambda) = (1 - \lambda)^2(3 - \lambda) - (3 - \lambda) = (3 - \lambda)\left((1 - \lambda)^2 - 1\right) = (3 - \lambda)(\lambda^2 - 2\lambda) = \lambda(\lambda - 2)(3 - \lambda).$$

Step 3. Solve $\lambda(\lambda - 2)(3 - \lambda) = 0$:

$$\lambda_1 = 0, \qquad \lambda_2 = 2, \qquad \lambda_3 = 3.$$
