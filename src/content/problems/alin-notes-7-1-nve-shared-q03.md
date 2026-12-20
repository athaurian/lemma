---
id: "alin-notes-7-1-nve-shared-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 3
question_label: "Menentukan semua nilai eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-7-1-nve-shared-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 10)"
rubric_files: []
has_diagram: false
---

## Problem

Menentukan semua nilai eigen dari $A$

Diberikan:

$$A = \begin{bmatrix} 3 & 9 \\ 0 & -7 \end{bmatrix}$$

- Tentukan $A - \lambda I$
- Hitung determinan
- Buat persamaan karakteristik
- Selesaikan

[penyelesaian persamaan karakteristik merupakan nilai eigen dari $A$]

## Hint

Subtract $\lambda$ from the diagonal, take the determinant, and solve the resulting polynomial.

## Solution

$$A - \lambda I = \begin{bmatrix} 3 - \lambda & 9 \\ 0 & -7 - \lambda \end{bmatrix}$$

Since the matrix is triangular, the determinant is the product of the diagonal entries:

$$\det(A - \lambda I) = (3 - \lambda)(-7 - \lambda) = -(3 - \lambda)(7 + \lambda).$$

The characteristic equation is $(3 - \lambda)(-7 - \lambda) = 0$, so $\lambda = 3$ or $\lambda = -7$.

Expanding gives $\lambda^2 + 4\lambda - 21 = (\lambda - 3)(\lambda + 7) = 0$, the same roots. The eigenvalues are $3$ and $-7$, which are also the diagonal entries of this triangular matrix.
