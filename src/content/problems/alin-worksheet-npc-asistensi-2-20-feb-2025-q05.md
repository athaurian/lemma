---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q05"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 5
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "linear-systems"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 12)"
rubric_files: []
has_diagram: false
---

## Problem

T/F: $Ax = b$ dapat diselesaikan menggunakan inverse matriks koefisien, maka solusinya tunggal.

## Hint

If the coefficient matrix has an inverse, you can exhibit a solution explicitly. Then show that any other solution must equal it.

## Solution

Benar (True). Suppose the coefficient matrix $A$ is invertible. Then
$$x = A^{-1}b$$
solves the system, because $A(A^{-1}b) = (AA^{-1})b = Ib = b$.

Now let $y$ be any solution, so $Ay = b$. Multiplying both sides on the left by $A^{-1}$ gives
$$y = A^{-1}Ay = A^{-1}b = x.$$
Hence every solution equals $A^{-1}b$, so the solution is unique.