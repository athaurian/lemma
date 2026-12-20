---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q20"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 20
question_label: "Slide 42"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 42)"
rubric_files: []
has_diagram: false
---

## Problem

Semua SPL dapat diselesaikan dengan mencari inverse matriks koefisien

## Hint

The inverse method needs a square coefficient matrix whose determinant is nonzero. What happens when those conditions fail?

## Solution

Salah (False). The inverse method only applies when the coefficient matrix is square and invertible. It fails in the following cases.

- Non-square coefficient matrix: the overdetermined system $x = 1$, $x = 2$ has coefficient matrix $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$, which has no inverse.
- Singular coefficient matrix: $x + y = 1$, $x + y = 2$ has coefficient matrix $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ with determinant $0$, so no inverse exists, and the system is inconsistent anyway.
- Underdetermined system: $x + y = 1$ has one equation and two unknowns, so its coefficient matrix is $1 \times 2$.

Such systems are handled with row reduction (Gaussian elimination) instead, which works for every SPL.