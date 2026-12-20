---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 12
question_label: "12"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 24-25)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ matriks berukuran $m \times n$, $\operatorname{trace}(A^{T}A)$ dan $\operatorname{trace}(AA^{T})$ selalu terdefinisi.

(catatan: $\operatorname{trace}(X)$ terdefinisi jika $X$ persegi)

## Hint

Multiply the orders: $A^{T}$ is $n \times m$. What are the orders of $A^{T}A$ and $AA^{T}$?

## Solution

**Benar** (true). If $A$ is $m \times n$, then $A^{T}$ is $n \times m$.

- $A^{T}A$ is $(n \times m)(m \times n) = n \times n$, a square matrix, so its trace is defined.
- $AA^{T}$ is $(m \times n)(n \times m) = m \times m$, also square, so its trace is defined.

Both products are square for every $m \times n$ matrix $A$, so both traces always exist.
