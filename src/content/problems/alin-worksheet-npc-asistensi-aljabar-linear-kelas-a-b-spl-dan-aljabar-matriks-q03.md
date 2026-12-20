---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 3
question_label: "03"
points: null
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
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 6-7)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ adalah matriks berordo $6 \times 4$ dan $B$ adalah matriks berordo $m \times n$, dan $(B^{T} A^{T})$ adalah matriks berordo $2 \times 6$, maka $m = 4$ dan $n = 2$.

## Hint

Transposing swaps the order. Write the order of $B^{T}A^{T}$ in terms of $m$ and $n$, then compare it with $2 \times 6$.

## Solution

**Benar** (true). Since $A$ is $6 \times 4$, $A^{T}$ is $4 \times 6$. Since $B$ is $m \times n$, $B^{T}$ is $n \times m$. The product $B^{T}A^{T}$ is defined only when the inner sizes match, that is $m = 4$, and then

$$(n \times m)(4 \times 6) = (n \times 6).$$

It is given that the result is $2 \times 6$, so $n = 2$. Therefore $m = 4$ and $n = 2$, as claimed.
