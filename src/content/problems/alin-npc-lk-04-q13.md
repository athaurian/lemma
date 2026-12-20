---
id: "alin-npc-lk-04-q13"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 13
question_label: "C7"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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

Jika $A$ dapat didiagonalisasi, maka $A^{-1}$ juga dapat didiagonalisasi.

## Hint

Invert $A = PDP^{-1}$ and invert the diagonal matrix.

## Solution

**BENAR**, provided $A$ is invertible, which is implicit in the notation $A^{-1}$. If $A = PDP^{-1}$ with $D$ diagonal and $A^{-1}$ exists, then $\det(A) \neq 0$, so every diagonal entry of $D$ is nonzero and $D^{-1}$ exists. Then

$$A^{-1} = (PDP^{-1})^{-1} = P D^{-1} P^{-1},$$

and $D^{-1}$ is diagonal, so $A^{-1}$ is diagonalizable.

Strictly speaking, if $A$ is singular, for example the diagonalizable matrix $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, then $A^{-1}$ does not exist, so the statement only makes sense for invertible $A$.
