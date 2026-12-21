---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 7
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 4: menentukan nilai eigen

Tentukan semua nilai eigen dari matriks persegi $A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 3 & 3 \\ -2 & 1 & 1 \end{pmatrix}$

## Hint

Compute $\det(A - \lambda I)$, simplify the polynomial, and factor it.

## Solution

**1. Tentukan persamaan karakteristik $\det(A - \lambda I) = 0$:**

$$\det(A - \lambda I) = \det\begin{pmatrix} 1 - \lambda & 1 & 1 \\ 0 & 3 - \lambda & 3 \\ -2 & 1 & 1 - \lambda \end{pmatrix} = (1 - \lambda)^2(3 - \lambda) - 6 + 2(3 - \lambda) - 3(1 - \lambda).$$

**2. Ubah ke persamaan sukubanyak karakteristik:**

$$(1 - \lambda)^2(3 - \lambda) - 6 + 2(3 - \lambda) - 3(1 - \lambda) = 0.$$

Collect the last three terms:

$$-6 + 2(3 - \lambda) - 3(1 - \lambda) = -6 + 6 - 2\lambda - 3 + 3\lambda = -(3 - \lambda),$$

so the equation becomes

$$(1 - \lambda)^2(3 - \lambda) - (3 - \lambda) = 0.$$

**3. Selesaikan:**

Factor out $(3 - \lambda)$:

$$(3 - \lambda)\left[(1 - \lambda)^2 - 1\right] = (3 - \lambda)(\lambda^2 - 2\lambda) = \lambda(\lambda - 2)(3 - \lambda) = 0.$$

Hence

$$\lambda_1 = 0, \qquad \lambda_2 = 2, \qquad \lambda_3 = 3.$$

As a check, the sum is $5$, which equals the trace $1 + 3 + 1$, and the product is $0$, which equals $\det(A)$.
