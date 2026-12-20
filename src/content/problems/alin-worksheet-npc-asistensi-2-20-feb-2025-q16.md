---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q16"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 16
question_label: "Slide 35"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 35)"
rubric_files: []
has_diagram: false
---

## Problem

T/F Jika $A$ adalah matriks persegi dan $Ax = 0$ memiliki tak hingga banyak solusi, maka solusi dari $Ax = 0$ dapat dicari dengan menggunakan metode inverse.

## Hint

The inverse method needs $A^{-1}$ to exist. What does infinitely many solutions say about that?

## Solution

Salah (False). If $Ax = 0$ has infinitely many solutions, then $A$ is not invertible: for invertible $A$ the only solution would be $x = A^{-1}0 = 0$. Since $A^{-1}$ does not exist, the inverse method cannot be used. The system is solved instead by row reduction, which produces the free variables and the parametric solution.