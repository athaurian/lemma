---
id: "alin-npc-lk-02-q27"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 10
question_label: "C4"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "$EBT(A^{-1}) = EBT(A)$"
  - key: "b"
    text: "$A^{-1} = E_{4}^{-1}E_{3}^{-1}E_{2}^{-1}E_{1}^{-1}$"
  - key: "c"
    text: "SPL $A^{T}\\mathbf{x} = \\mathbf{0}$ memiliki solusi tidak trivial"
  - key: "d"
    text: "SPL $A^{-1}\\mathbf{x} = \\mathbf{b}$ memiliki solusi yaitu $\\mathbf{x} = A\\mathbf{b}$"
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $A = E_{1}E_{2}E_{3}E_{4}$ dengan $E_{1}$, $E_{2}$, $E_{3}$, $E_{4}$ merupakan matriks-matriks elementer. Pernyataan berikut ini yang SALAH adalah...

a. $EBT(A^{-1}) = EBT(A)$

b. $A^{-1} = E_{4}^{-1}E_{3}^{-1}E_{2}^{-1}E_{1}^{-1}$

c. SPL $A^{T}\mathbf{x} = \mathbf{0}$ memiliki solusi tidak trivial

d. SPL $A^{-1}\mathbf{x} = \mathbf{b}$ memiliki solusi yaitu $\mathbf{x} = A\mathbf{b}$

## Hint

A product of elementary matrices is invertible, so $A$, $A^{-1}$ and $A^{T}$ are all invertible. What can a homogeneous system with an invertible coefficient matrix have as solutions?

## Solution

Answer: c.

Since each $E_i$ is invertible, $A = E_1E_2E_3E_4$ is invertible, and so are $A^{-1}$ and $A^T$.

a. True: the reduced row echelon form of any invertible matrix is $I$, so both $EBT(A^{-1})$ and $EBT(A)$ equal $I$.
b. True: $(E_1E_2E_3E_4)^{-1} = E_4^{-1}E_3^{-1}E_2^{-1}E_1^{-1}$.
c. False: $A^T$ is invertible, so $A^T\mathbf{x} = \mathbf{0}$ has only the trivial solution.
d. True: $A^{-1}\mathbf{x} = \mathbf{b}$ gives $\mathbf{x} = (A^{-1})^{-1}\mathbf{b} = A\mathbf{b}$.
