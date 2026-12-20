---
id: "alin-uts-2024-q06"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$AB^{T}$ mempunyai inverse"
  - key: "b"
    text: "$A+B$ mempunyai inverse"
  - key: "c"
    text: "$kA$ mempunyai inverse untuk setiap $k$"
  - key: "d"
    text: "$(A+B)^2 = A^2 + 2AB + B^2$"
  - key: "e"
    text: "$AB$ tidak mempunyai inverse"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 15-16)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A dan B dua matriks yang berukuran sama dan memiliki inverse, maka

a. $AB^{T}$ mempunyai inverse

b. $A+B$ mempunyai inverse

c. $kA$ mempunyai inverse untuk setiap $k$

d. $(A+B)^2 = A^2 + 2AB + B^2$

e. $AB$ tidak mempunyai inverse

## Hint

Use the identities $(MN)^{-1} = N^{-1}M^{-1}$ and $(M^{T})^{-1} = (M^{-1})^{T}$, and try to break the other options with counterexamples.

## Solution

The answer is **a**.

- **a. True.** $(AB^{T})^{-1} = (B^{T})^{-1}A^{-1} = (B^{-1})^{T}A^{-1}$, because $B^{T}$ is invertible whenever $B$ is.
- **b. False.** Take $A = I$ and $B = -I$: $A+B = 0$, which is not invertible.
- **c. False.** For $k = 0$, $kA = 0$ is not invertible.
- **d. False.** $(A+B)^2 = A^2 + AB + BA + B^2 \neq A^2 + 2AB + B^2$ in general, since $AB \neq BA$ in general.
- **e. False.** $AB$ is invertible with $(AB)^{-1} = B^{-1}A^{-1}$.