---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q01"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 1
question_label: "Slide 2"
points: null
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 2)"
rubric_files: []
has_diagram: false
---

## Problem

T/F: A matriks persegi yang tidak mempunyai inverse, maka A tidak mempunyai determinan.

## Hint

Recall that the determinant is defined for every square matrix, and that a matrix is invertible exactly when its determinant is nonzero.

## Solution

Salah (False). Every square matrix has a determinant, so the conclusion "A tidak mempunyai determinan" is impossible. What is true is the converse direction: a square matrix is singular exactly when its determinant is zero. If $\det(A) \neq 0$, then
$$A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)$$
exists. Therefore a matrix without an inverse must have $\det(A) = 0$. For example,
$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$$
has no inverse, and its determinant is $0$.