---
id: "alin-npc-lk-02-q12"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 12
question_label: "C4"
points: 3
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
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

$A$ matriks persegi dan merupakan matriks koefisien suatu SPL yang mempunyai tak hingga banyak solusi, maka solusi SPL tersebut dapat ditentukan menggunakan Aturan Cramer.

## Hint

Cramer's rule divides by $\det(A)$. An infinite solution set forces a particular value for that determinant.

## Solution

Salah (False). Cramer's rule requires $\det(A) \neq 0$, which gives a unique solution. If the system has infinitely many solutions, then $A$ is singular, so $\det(A) = 0$ and Cramer's rule cannot be applied (its formulas would divide by zero). For example
$$x + y = 1, \qquad 2x + 2y = 2$$
has infinitely many solutions, but $\det \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix} = 0$.
