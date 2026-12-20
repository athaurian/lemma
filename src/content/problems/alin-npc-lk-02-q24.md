---
id: "alin-npc-lk-02-q24"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 7
question_label: "C1"
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

A dan B merupakan matriks berordo nxn, maka $(A + B)^{2} = A^{2} + 2AB + B^{2}$

## Hint

Expand the left side and compare with the right side term by term.

## Solution

Salah (False). Expanding,
$$(A+B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2,$$
which equals $A^2 + 2AB + B^2$ only if $AB = BA$. Matrix multiplication is not commutative. Counterexample:
$$A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}.$$
Then $(A+B)^2 = I_2$, while $A^2 + 2AB + B^2 = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$.
