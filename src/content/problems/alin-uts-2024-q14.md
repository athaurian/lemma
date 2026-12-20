---
id: "alin-uts-2024-q14"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 14
question_label: "14"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$A^{-1}$"
  - key: "b"
    text: "$AB$"
  - key: "c"
    text: "$A^{-1}B^{-1}$"
  - key: "d"
    text: "Semua jawaban benar"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 39-40)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui bahwa A dan B berordo nxn dan mempunyai inverse, maka dapat disimpulkan matriks berikut ini memiliki inverse

a. $A^{-1}$

b. $AB$

c. $A^{-1}B^{-1}$

d. Semua jawaban benar

## Hint

Use that the inverse of a product reverses the order, $(AB)^{-1} = B^{-1}A^{-1}$, and that the inverse of $A^{-1}$ is $A$ itself.

## Solution

The answer is **d**, since all three matrices are invertible:

- **a.** $(A^{-1})^{-1} = A$, so $A^{-1}$ is invertible.
- **b.** $(AB)^{-1} = B^{-1}A^{-1}$. Since $A$ and $B$ are invertible and of order $n \times n$, $AB$ is invertible as well. Equivalently, $\det(AB) = \det(A)\det(B) \neq 0$.
- **c.** $(A^{-1}B^{-1})^{-1} = (B^{-1})^{-1}(A^{-1})^{-1} = BA$, so $A^{-1}B^{-1}$ is invertible. Equivalently, $\det(A^{-1}B^{-1}) = \frac{1}{\det(A)\det(B)} \neq 0$.