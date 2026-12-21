---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 5
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3: mencari nilai-nilai eigen

Tentukan semua nilai eigen $A = \begin{pmatrix} 2 & 0 \\ 4 & 1 \end{pmatrix}$

## Hint

Solve the characteristic equation $\det(A - \lambda I) = 0$.

## Solution

First form $A - \lambda I$ and set its determinant to zero:

$$\det\begin{pmatrix} 2 - \lambda & 0 \\ 4 & 1 - \lambda \end{pmatrix} = 0.$$

Expanding along the first row (or using the diagonal product minus the off-diagonal product):

$$(2 - \lambda)(1 - \lambda) - 0 \cdot 4 = 0.$$

The slide prints $0.4$ here, meaning $0 \cdot 4$. Since the second term vanishes,

$$(2 - \lambda)(1 - \lambda) = 0.$$

Hence the eigenvalues are

$$\lambda_1 = 2, \qquad \lambda_2 = 1.$$
