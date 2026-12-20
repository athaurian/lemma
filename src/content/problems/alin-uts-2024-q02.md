---
id: "alin-uts-2024-q02"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\det(A^{-1}A^{T}) = 1$"
  - key: "b"
    text: "$\\det(A) - \\det(A^{-1}) = 0$"
  - key: "c"
    text: "Semua jawaban lainnya BENAR"
  - key: "d"
    text: "$\\det(A^{T}A) = 1$"
correct_choice: "c"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 4-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The embedded quiz screenshot marks option d as wrong and prints 'The correct answer is: Det(A^-1 A^T) = 1' (option a), but the deck's worked solution proves a, b and d are all true, which makes c the complete answer. Recorded as c."
---

## Problem

Matriks $A$ dikatakan ortogonal jika $A^{-1} = A^{T}$. Jika $A$ ortogonal maka

a. $\det(A^{-1}A^{T}) = 1$

b. $\det(A) - \det(A^{-1}) = 0$

c. Semua jawaban lainnya BENAR

d. $\det(A^{T}A) = 1$

## Hint

An orthogonal matrix satisfies $A^{-1} = A^{T}$, so $A^{T}A = I$ and $\det(A) = \pm 1$.

## Solution

The answer is **c**: every other statement is true.

- **d.** $A^{T}A = A^{-1}A = I$, hence $\det(A^{T}A) = \det(I) = 1$.
- **a.** By multiplicativity of the determinant, $\det(A^{-1}A^{T}) = \det(A^{-1})\det(A^{T}) = (1/\det(A))\det(A) = 1$.
- **b.** Since $A^{T}A = I$ we get $\det(A)^2 = 1$, so $\det(A) = \pm 1$ and $\det(A^{-1}) = 1/\det(A) = \det(A)$. Hence $\det(A) - \det(A^{-1}) = 0$.

Since the other three statements are all true, option c ("all other answers are correct") is the complete answer.