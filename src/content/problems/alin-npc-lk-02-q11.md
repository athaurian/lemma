---
id: "alin-npc-lk-02-q11"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 11
question_label: "C3"
points: 3
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ tidak mempunyai invers, maka $A$ tidak mempunyai determinan.

## Hint

Every square matrix has a determinant. Ask what value it must have when $A$ is singular.

## Solution

Salah (False). Every square matrix has a determinant. If $A$ has no inverse then $A$ is singular, which is equivalent to $\det(A) = 0$. For example $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ has no inverse, yet $\det(A) = 4 - 4 = 0$, so its determinant exists and equals zero.
