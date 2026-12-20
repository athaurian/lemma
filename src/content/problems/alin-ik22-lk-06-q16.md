---
id: "alin-ik22-lk-06-q16"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 16
language: "id"
question_label: "B4"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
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
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ matriks non-singular yang dapat didiagonalkan, maka $A^T$ dan $A^{-1}$ juga dapat didiagonalkan.

## Hint

Write $A = PDP^{-1}$ with $D$ diagonal and take the transpose and the inverse of both sides.

## Solution

**BENAR.** Since $A$ is diagonalizable, $A = PDP^{-1}$ with $D$ diagonal and $P$ invertible. Because $A$ is nonsingular, every diagonal entry of $D$ is nonzero.

For the transpose,

$$A^T = (PDP^{-1})^T = (P^{-1})^T D^T P^T = (P^T)^{-1} D P^T,$$

and $D^T = D$ is diagonal, so $A^T$ is diagonalizable (it has $P^T$ as its eigenvector matrix).

For the inverse,

$$A^{-1} = (PDP^{-1})^{-1} = P D^{-1} P^{-1},$$

and $D^{-1}$ is diagonal because every diagonal entry is nonzero. Hence $A^{-1}$ is diagonalizable with the same eigenvector matrix $P$.
