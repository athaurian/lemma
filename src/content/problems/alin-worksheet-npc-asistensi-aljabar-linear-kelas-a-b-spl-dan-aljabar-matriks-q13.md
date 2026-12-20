---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 13
question_label: "13"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 26-27)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ matriks persegi dengan entri Real, maka $AA^{T}$ selalu simetris

## Hint

A matrix $M$ is symmetric when $M^{T} = M$. Use the rule $(XY)^{T} = Y^{T}X^{T}$ on $AA^{T}$.

## Solution

**Benar** (true). A matrix $M$ is symmetric if $M^{T} = M$. Using $(XY)^{T} = Y^{T}X^{T}$ and $(X^{T})^{T} = X$,

$$(AA^{T})^{T} = (A^{T})^{T} A^{T} = A A^{T}.$$

Hence $AA^{T}$ equals its own transpose and is symmetric. The argument holds for real entries (in fact over any field).
