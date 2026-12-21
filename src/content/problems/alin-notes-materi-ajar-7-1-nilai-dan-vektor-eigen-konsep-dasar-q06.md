---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 6
question_label: "Menentukan semua nilai eigen dari A"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 25)"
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

The matrix is triangular, so its determinant is the product of its diagonal entries.

## Solution

**Tentukan $A - \lambda I$:**

$$A - \lambda I = \begin{bmatrix} 3 - \lambda & 9 \\ 0 & -7 - \lambda \end{bmatrix}.$$

**Hitung determinan:** since the matrix is triangular,

$$\det(A - \lambda I) = (3 - \lambda)(-7 - \lambda).$$

**Buat persamaan karakteristik:**

$$(3 - \lambda)(-7 - \lambda) = 0.$$

**Selesaikan:** the product vanishes when $\lambda = 3$ or $\lambda = -7$. Expanding first gives

$$\lambda^2 + 4\lambda - 21 = (\lambda - 3)(\lambda + 7) = 0,$$

the same two roots.

So the eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = -7$, the diagonal entries of this triangular matrix.
