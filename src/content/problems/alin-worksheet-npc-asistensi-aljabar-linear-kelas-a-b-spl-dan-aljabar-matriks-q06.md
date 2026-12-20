---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 6
question_label: "06"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 12-13)"
rubric_files: []
has_diagram: false
---

## Problem

Untuk setiap matriks persegi $A$, $\operatorname{trace}(A^{T}) = \operatorname{trace}(A)$

## Hint

Write the trace as a sum over the main diagonal and use the definition of the transpose.

## Solution

**Benar** (true). For a square $A$ of order $n$,

$$\operatorname{trace}(A) = \sum_{i=1}^{n} a_{ii}.$$

The transpose satisfies $(A^{T})_{ij} = a_{ji}$, so its diagonal entries are $(A^{T})_{ii} = a_{ii}$. Therefore

$$\operatorname{trace}(A^{T}) = \sum_{i=1}^{n} (A^{T})_{ii} = \sum_{i=1}^{n} a_{ii} = \operatorname{trace}(A).$$

Transposing swaps rows and columns, but the diagonal entries $(i,i)$ keep their position.
