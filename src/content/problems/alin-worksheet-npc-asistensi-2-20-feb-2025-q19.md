---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q19"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 19
question_label: "Slide 41"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 41)"
rubric_files: []
has_diagram: false
---

## Problem

A merupakan matriks diagonal dengan $trace(A) = 7$, maka dipastikan $A$ mempunyai inverse

## Hint

For a diagonal matrix both the trace and the determinant are read off the diagonal. Can a diagonal entry be zero while the sum stays $7$?

## Solution

Salah (False). A diagonal matrix is invertible exactly when no diagonal entry is zero, and its trace is only the sum of those entries. For example
$$A = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 4 \end{bmatrix}$$
is diagonal with $\operatorname{trace}(A) = 3 + 0 + 4 = 7$, but $\det(A) = 0$, so $A$ has no inverse. The trace says nothing about whether an individual diagonal entry vanishes.