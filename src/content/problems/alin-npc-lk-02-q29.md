---
id: "alin-npc-lk-02-q29"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 12
question_label: "C6"
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

A+B mempunyai invers, maka A mempunyai invers dan B juga mempunyai invers.

## Hint

Try to make $A + B$ invertible while one of the summands is singular.

## Solution

Salah (False). Take
$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}.$$
$B$ is singular, yet $A + B = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has determinant $1$, so $A + B$ is invertible. Hence the invertibility of the sum does not force the invertibility of each term.
