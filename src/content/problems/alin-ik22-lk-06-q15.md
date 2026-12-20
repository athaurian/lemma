---
id: "alin-ik22-lk-06-q15"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-06"
question_number: 15
language: "id"
question_label: "B3"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK6_NilaiEigenVektorEigen_Diagonalisasi_Mei2023.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui bahwa dua vektor eigen saling bebas linear, dapat disimpulkan bahwa mereka berasal dari ruang eigen yang berbeda.

## Hint

An eigenspace can have dimension larger than one. Look for a matrix whose eigenspace is the whole space.

## Solution

**SALAH.** Two linearly independent eigenvectors can belong to the same eigenspace. Counterexample: $A = I_2$ has the single eigenvalue $1$ with eigenspace $E_1 = \mathbb{R}^2$, and $e_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $e_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ are linearly independent eigenvectors, both from $E_1$.

What is true is the converse: eigenvectors belonging to different eigenspaces are automatically linearly independent.
