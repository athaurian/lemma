---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q11"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 11
question_label: "Slide 24"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$Ax = b$ konsisten dengan satu solusi untuk setiap $b$'
  - key: "b"
    text: '$Ax = 0$ mempunyai solusi trivial'
  - key: "c"
    text: 'Bentuk eselon baris tereduksi dari $A$ adalah $I$'
  - key: "d"
    text: '$A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 24)"
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini pernyataan tentang matriks persegi $A$ yang TIDAK ekuivalen dengan: $A$ mempunyai inverse adalah

## Hint

For an invertible $A$, three of the options characterize it exactly. Read the remaining one literally: which statement is true even when $A$ is singular?

## Solution

The answer is b. Read literally, "$Ax = 0$ mempunyai solusi trivial" says only that the trivial solution exists, and $x = 0$ always solves $Ax = 0$, whether or not $A$ is invertible. So this statement holds for every square matrix and cannot be equivalent to invertibility. The statement that would be equivalent is "$Ax = 0$ mempunyai hanya solusi trivial".

The other three are equivalent to $A$ being invertible.

- a: if $A$ is invertible, $x = A^{-1}b$ is the unique solution for every $b$. Conversely, unique solvability for every $b$ forces $A$ to be invertible.
- c: $A$ is invertible exactly when its reduced row echelon form is $I$.
- d: $A$ is a product of elementary matrices exactly when $A$ is invertible, since elementary matrices are invertible and every invertible matrix reduces to $I$ by elementary row operations.