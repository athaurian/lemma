---
id: "alin-npc-lk-02-q21"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 4
question_label: "B4"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Apa yang dimaksud dengan matriks elementer? Berikan 3 contoh matriks elementer yang masing-masing merupakan hasil penerapan OBE (Operasi Baris Elementer) yang berbeda-beda. Kemudian, tentukan invers dari masing-masing matriks elementer tersebut.

## Hint

An elementary matrix is the identity after one row operation. Each elementary row operation has an inverse operation of the same type.

## Solution

An elementary matrix is a matrix obtained by applying exactly one elementary row operation to the identity matrix $I_n$.

Three examples with $I_2$ and their inverses:
1. Row swap $R_1 \leftrightarrow R_2$: $E_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, and $E_1^{-1} = E_1$.
2. Scaling $R_1 \leftarrow 2R_1$: $E_2 = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$, and $E_2^{-1} = \begin{bmatrix} 1/2 & 0 \\ 0 & 1 \end{bmatrix}$.
3. Row addition $R_2 \leftarrow R_2 + 3R_1$: $E_3 = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$, and $E_3^{-1} = \begin{bmatrix} 1 & 0 \\ -3 & 1 \end{bmatrix}$.

In each case the inverse is again an elementary matrix, obtained by reversing the row operation.
