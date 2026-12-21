---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 4
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 18)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3: mencari nilai-nilai eigen

Tentukan semua nilai eigen $A = \begin{bmatrix} 2 & 0 \\ 4 & 1 \end{bmatrix}$

## Hint

Solve the characteristic equation $\det(A - \lambda I) = 0$.

## Solution

Form $A - \lambda I$ and set its determinant to zero:

$$\det(A - \lambda I) = \det\begin{bmatrix} 2 - \lambda & 0 \\ 4 & 1 - \lambda \end{bmatrix} = (2 - \lambda)(1 - \lambda) - 0 \cdot 4 = (2 - \lambda)(1 - \lambda) = 0.$$

The characteristic equation is $(2 - \lambda)(1 - \lambda) = 0$, so the eigenvalues are

$$\lambda_1 = 2, \qquad \lambda_2 = 1.$$

As a check, the trace is $2 + 1 = 3$ and the determinant is $2 \cdot 1 = 2$, which match the sum and the product of the eigenvalues.
