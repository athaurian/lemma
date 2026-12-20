---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q04"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 4
question_label: "Slide 10"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 10)"
rubric_files: []
has_diagram: false
---

## Problem

T/F: Jika A adalah matriks persegi yang memiliki invers, maka SPL $Ax = 0$ mempunyai solusi trivial saja.

## Hint

Multiply both sides of the homogeneous system by $A^{-1}$.

## Solution

Benar (True). Suppose $A$ is invertible and $x$ solves $Ax = 0$. Multiplying both sides on the left by $A^{-1}$ gives
$$A^{-1}Ax = A^{-1}0 \implies Ix = 0 \implies x = 0.$$
So the only solution of $Ax = 0$ is the trivial one. The converse also holds: if $Ax = 0$ has only the trivial solution, the columns of $A$ are linearly independent and $A$ is invertible.