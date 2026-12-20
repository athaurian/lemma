---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q09"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 9
question_label: "Slide 20"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 20)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks berikut ini.
$$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 0 & 0 & 0 \\ 12 & 1 & 0 \\ 0 & -1 & 1 \end{pmatrix}, \quad C = \begin{pmatrix} 1 & 9 & 0 \\ 1 & 3 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$
Manakah yang memiliki invers?

## Hint

A square matrix has an inverse exactly when its determinant is nonzero. Look for rows that make a determinant vanish before computing.

## Solution

A square matrix is invertible if and only if its determinant is nonzero.

- $A$ has two equal rows, so $\det(A) = 0$ and $A$ has no inverse.
- $B$ has a zero row, so $\det(B) = 0$ and $B$ has no inverse.
- Expanding $C$ along its last row, the only nonzero term is $1 \cdot \begin{vmatrix} 1 & 9 \\ 1 & 3 \end{vmatrix} = 3 - 9 = -6$. Since $\det(C) = -6 \neq 0$, $C$ has an inverse.

So only $C$ has an inverse.