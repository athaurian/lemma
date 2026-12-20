---
id: "alin-npc-lk-06-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 7
question_label: "C1"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Nilai eigen nol dimiliki setiap matriks yang determinannya nol.

## Hint

The determinant is the product of the eigenvalues. Equivalently, $\det(A) = \det(A - 0I)$.

## Solution

**BENAR.** For an $n \times n$ matrix, $\det(A) = \prod_i \lambda_i$ over the eigenvalues counted with algebraic multiplicity, so $\det(A) = 0$ forces some $\lambda_i = 0$. Equivalently, $\det(A - 0I) = \det(A) = 0$ means $0$ is a root of the characteristic polynomial, so $A\mathbf{x} = 0\mathbf{x} = \mathbf{0}$ has a nonzero solution $\mathbf{x}$. That $\mathbf{x}$ is an eigenvector with eigenvalue $0$. The converse also holds: if $0$ is an eigenvalue then $\det(A) = 0$.
