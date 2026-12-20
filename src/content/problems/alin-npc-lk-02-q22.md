---
id: "alin-npc-lk-02-q22"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 5
question_label: "B5"
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-02-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Meninjau soal sebelumnya (soal 4), bagaimana prosedur umum dalam menentukan invers matriks elementer? Terapkan prosedur tersebut untuk menentukan invers matriks A berikut (jika ada) dengan OBE:
$$A = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 3 & 1 \\ 1 & 2 & -2 \end{bmatrix}$$
Kemudian, jika diketahui vektor $\mathbf{b} = \begin{bmatrix} 1 \\ 7 \\ -3 \end{bmatrix}$ merupakan vektor hasil dari SPL $A\mathbf{x} = \mathbf{b}$, bagaimana Anda dapat menentukan penyelesaian SPL tersebut menggunakan invers dari matriks A? Tentukan penyelesaian SPL tersebut.

## Hint

For an elementary matrix, undo the single row operation. For $A$, row-reduce $[A \mid I]$ to $[I \mid A^{-1}]$, then compute $\mathbf{x} = A^{-1}\mathbf{b}$.

## Solution

Procedure for the inverse of an elementary matrix: identify the one row operation that produced $E$ from $I$, and apply the inverse operation to $I$: swap the same two rows back, scale the row by $1/k$, or subtract the same multiple of the row. The result is $E^{-1}$, which is again elementary.

For $A$, form $[A \mid I]$ and reduce:
$$\left[\begin{array}{ccc|ccc} 2 & -1 & 0 & 1 & 0 & 0 \\ 0 & 3 & 1 & 0 & 1 & 0 \\ 1 & 2 & -2 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 8/17 & 2/17 & 1/17 \\ 0 & 1 & 0 & -1/17 & 4/17 & 2/17 \\ 0 & 0 & 1 & 3/17 & 5/17 & -6/17 \end{array}\right].$$
The left block reaches $I$, so $A$ is invertible and
$$A^{-1} = \frac{1}{17}\begin{bmatrix} 8 & 2 & 1 \\ -1 & 4 & 2 \\ 3 & 5 & -6 \end{bmatrix}.$$
Then $A\mathbf{x} = \mathbf{b}$ gives $\mathbf{x} = A^{-1}\mathbf{b}$:
$$\mathbf{x} = \frac{1}{17}\begin{bmatrix} 8 & 2 & 1 \\ -1 & 4 & 2 \\ 3 & 5 & -6 \end{bmatrix}\begin{bmatrix} 1 \\ 7 \\ -3 \end{bmatrix} = \frac{1}{17}\begin{bmatrix} 19 \\ 21 \\ 56 \end{bmatrix} = \begin{bmatrix} 19/17 \\ 21/17 \\ 56/17 \end{bmatrix}.$$
