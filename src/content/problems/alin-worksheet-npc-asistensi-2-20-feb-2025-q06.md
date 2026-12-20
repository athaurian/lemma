---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q06"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 6
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'SPL $A^T x = 0$ mempunyai solusi tidak trivial'
  - key: "b"
    text: 'SPL $A^{-1} x = b$ mempunyai solusi $x = Ab$'
  - key: "c"
    text: '$A^{-1} = E_4^{-1}E_3^{-1}E_2^{-1}E_1^{-1}$'
  - key: "d"
    text: '$EBT(A^{-1}) = EBT(A)$'
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 14)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $A = E_1E_2E_3E_4$ dengan $E_1, E_2, E_3, E_4$ adalah matriks-matriks elementer. Maka pernyataan berikut ini yang SALAH adalah

## Hint

Every elementary matrix is invertible, so $A$ is invertible as well. Which of the statements would need $A$ to be singular?

## Solution

Each $E_i$ is an elementary matrix, hence invertible, so $A = E_1E_2E_3E_4$ is invertible too.

- a. Since $A$ is invertible, $A^T$ is invertible, so $A^T x = 0$ has only the trivial solution $x = 0$. The statement claims a nontrivial solution, so it is false.
- b. $A^{-1}x = b$ implies $x = A(A^{-1}x) = Ab$, so this is true.
- c. By the product rule for inverses, $(E_1E_2E_3E_4)^{-1} = E_4^{-1}E_3^{-1}E_2^{-1}E_1^{-1}$, true.
- d. Both $A$ and $A^{-1}$ are invertible, so both reduce to the identity and $EBT(A^{-1}) = EBT(A) = I$, true.

The statement that is SALAH is a.