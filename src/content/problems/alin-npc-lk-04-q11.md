---
id: "alin-npc-lk-04-q11"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 11
question_label: "C5"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A_{n \times n}$ dapat didiagonalkan, maka terdapat basis dari $\mathbb{R}^{n}$ yang terdiri atas vektor-vektor eigen dari $A$.

## Hint

Write $A = PDP^{-1}$ and look at the columns of $P$.

## Solution

**BENAR.** If $A$ is diagonalizable, then $A = PDP^{-1}$ with $D$ diagonal and $P$ invertible. The columns of $P$ are eigenvectors of $A$, and the diagonal entries of $D$ are the matching eigenvalues. Since $P$ is invertible, its $n$ columns are linearly independent, and $n$ independent vectors in $\mathbb{R}^{n}$ form a basis of $\mathbb{R}^{n}$. Hence there is a basis of $\mathbb{R}^{n}$ made of eigenvectors of $A$.

Conversely, if such a basis exists and those vectors are the columns of $P$, then $P$ is invertible and $P^{-1}AP$ is diagonal.
