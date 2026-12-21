---
id: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Nilai dan Vektor Eigen (Materi Ajar 7_1, Jan 2023)"
paper_slug: "alin-slides-25-materi-ajar-7-1-nilai-dan-vektor-eigen-jan-2023-2"
question_number: 9
question_label: "Latihan 7"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/25_Materi Ajar 7_ 1 Nilai dan Vektor Eigen Jan 2023 (2).pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 7

Tentukan apakah pernyataan di bawah ini bernilai benar atau salah

1. Suatu matriks mungkin memiliki nilai eigen nol, dan vektor nol pasti bukan vektor eigen untuk matriks manapun.
2. Vektor $x$ dan $y$ adalah vektor eigen $A$, maka $x = y$.
3. $\lambda_1$ dan $\lambda_2$ adalah nilai-nilai eigen $A$, maka $\det(A - \lambda_1 I) = \det(A - \lambda_2 I)$.

## Hint

Test each statement on a small example, and remember that an eigenvector must be nonzero.

## Solution

1. BENAR. A matrix can have $0$ as an eigenvalue, for example any singular matrix. The zero vector is never an eigenvector, since eigenvectors are required to be nonzero.

2. SALAH. Distinct eigenvectors can belong to the same eigenvalue. For $A = I_2$, both $x = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $y = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ are eigenvectors with eigenvalue $1$, and $x \ne y$.

3. BENAR. If $\lambda_1$ is an eigenvalue then $\det(A - \lambda_1 I) = 0$, and similarly $\det(A - \lambda_2 I) = 0$. Both sides equal $0$, so they are equal.
